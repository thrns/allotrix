import React, { useContext, useEffect, useState } from 'react';
import SearchBar from '../components/SearchBar';
import { MatrixContext } from '../contexts/MatrixContext';
import { useNavigate } from 'react-router-dom';
import { CheckMatrix } from '../utils/CheckMatrix';
import { AuthContext } from '../contexts/AuthContext';
import VerifyAllotCommitteeMatrix from '../components/verify-allotments/VerifyAllotCommitteeMatrix';

const VerifyAllots = ({ openSidebar, setOpenSidebar }) => {

    const { committeeMatrix } = useContext(MatrixContext);
    const { user } = useContext(AuthContext);

    const [searchTerm, setSearchTerm] = useState(null);

    // Convert object to array before filtering
    const committeeArray = Object.values(committeeMatrix);

    const filteredCommittees = searchTerm 
        ? committeeArray.filter(committee => 
            committee.committeeName.toLowerCase().includes(searchTerm.toLowerCase())
          )
        : committeeArray;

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

