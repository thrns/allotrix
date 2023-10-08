import React, { useContext, useState } from 'react';
import ReallotmentCommitteeMatrix from '../components/reallotment/ReallotmentCommitteeMatrix';
import SearchBar from '../components/SearchBar';
import { MatrixContext } from '../contexts/MatrixContext';

const Reallotment = () => {

    const { committeeMatrix } = useContext(MatrixContext);

    const [searchTerm, setSearchTerm] = useState('');

    const filteredCommittees = searchTerm 
        ? committeeMatrix.filter(committee => 
            committee.committeeName.toLowerCase().includes(searchTerm.toLowerCase())
