import React, { useContext, useEffect, useState } from 'react';
import ReallotmentCommitteeMatrix from '../components/reallotment/ReallotmentCommitteeMatrix';
import SearchBar from '../components/SearchBar';
import { MatrixContext } from '../contexts/MatrixContext';
import { useNavigate } from 'react-router-dom';
import { CheckMatrix } from '../utils/CheckMatrix';
import { AuthContext } from '../contexts/AuthContext';

const Reallotment = ({ openSidebar, setOpenSidebar }) => {

    const { committeeMatrix } = useContext(MatrixContext);
    const { user } = useContext(AuthContext);

    const [searchTerm, setSearchTerm] = useState(null);

    const filteredCommittees = searchTerm 
        ? Object.entries(committeeMatrix).filter(([key, committee]) =>
            key.toLowerCase().includes(searchTerm.toLowerCase())
          )
        : Object.entries(committeeMatrix);

    useEffect(() => {
        setOpenSidebar(true);
    }, [openSidebar]);

    const navigate = useNavigate();

    useEffect(() => {
        const checkUserMatrix = async () => {
            if(user) {
                const res = await CheckMatrix(user);
                if (res === false) {
                    navigate("/setup");
                } 
            }
        }

        checkUserMatrix();
    }, []);
