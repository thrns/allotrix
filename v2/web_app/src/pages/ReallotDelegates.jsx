import React, { useContext, useEffect, useState } from 'react';
import Delegates from '../components/reallotment/Delegates';
import SearchBar from '../components/SearchBar';
import { useNavigate, useParams } from 'react-router-dom';
import { AppContext } from '../contexts/AppContext';
import { ReallotContext } from '../contexts/ReallotContext';
import { LoaderContext } from '../contexts/LoaderContext';
import { AuthContext } from '../contexts/AuthContext';
import { CheckMatrix } from '../utils/CheckMatrix';
import Loader from '../components/Loader';

const ReallotDelegates = ({ openSidebar, setOpenSidebar }) => {

    const { allotrixUser } = useContext(AppContext);
    const { delegates, fetchDelegatesForReallotment } = useContext(ReallotContext);
    const { loading } = useContext(LoaderContext);
    const { user } = useContext(AuthContext);

    const params = useParams();
    const { committeeName } = params;

    const [searchTerm, setSearchTerm] = useState('');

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

    useEffect(() => {
        if (allotrixUser && committeeName) {
            fetchDelegatesForReallotment(committeeName);
        }
    }, [allotrixUser, committeeName]);

    useEffect(() => {
        setOpenSidebar(true);
    }, [openSidebar]);

    const filteredDelegates = searchTerm 
    ? delegates.filter(delegate => 
        delegate[0].toLowerCase().includes(searchTerm.toLowerCase()) ||
        delegate[1].toLowerCase().includes(searchTerm.toLowerCase()) ||
        delegate[5].toLowerCase().includes(searchTerm.toLowerCase())
      )
    : delegates;

    return (
