import React, { useContext, useEffect, useState } from 'react';
import SearchBar from '../components/SearchBar';
import WaitDelegate from '../components/waitlist/WaitDelegate';
import { WaitlistContext } from '../contexts/WaitlistContext';
import { LoaderContext } from '../contexts/LoaderContext';
import { useNavigate } from 'react-router-dom';
import { CheckMatrix } from '../utils/CheckMatrix';
import { AuthContext } from '../contexts/AuthContext';
import Loader from '../components/Loader';

const Waitlist = () => {

    const { waitlisted, fetchWaitlistedDelegates } = useContext(WaitlistContext);
    const { loading } = useContext(LoaderContext);
    const { user } = useContext(AuthContext);

    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchWaitlistedDelegates();
    }, []);

    const navigate = useNavigate();

    useEffect(() => {
        const checkUserMatrix = async () => {
            if (user) {
                const res = await CheckMatrix(user);
                if (res === false) {
                    navigate("/setup");
                }
            }
        }

        checkUserMatrix();
    }, []);

    const filteredDelegates = searchTerm 
    ? waitlisted.filter(delegate => 
        delegate[0].toLowerCase().includes(searchTerm.toLowerCase()) ||
        delegate[1].toLowerCase().includes(searchTerm.toLowerCase()) ||
        delegate[2].toLowerCase().includes(searchTerm.toLowerCase()) ||
        delegate[3].toLowerCase().includes(searchTerm.toLowerCase())
      )
