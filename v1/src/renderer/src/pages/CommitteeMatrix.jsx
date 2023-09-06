import React, { useContext, useEffect, useState } from 'react';
import MatrixCommitteeItem from '../components/matrix/MatrixCommitteeItem';
import SearchBar from '../components/SearchBar';
import { MatrixContext } from '../contexts/MatrixContext';

const CommitteeMatrix = ({ openSidebar, setOpenSidebar }) => {

    const { committeeMatrix } = useContext(MatrixContext);

    const [searchTerm, setSearchTerm] = useState('');

    const filteredCommittees = searchTerm 
        ? committeeMatrix.filter(committee => 
            committee.committeeName.toLowerCase().includes(searchTerm.toLowerCase())
          )
