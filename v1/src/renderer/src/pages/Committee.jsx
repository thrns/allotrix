import React, { useContext, useEffect, useState } from 'react';
import { IoSearch } from "react-icons/io5";
import CommitteeItem from '../components/committee/CommitteeItem';
import { MatrixContext } from '../contexts/MatrixContext';
import { Link } from 'react-router-dom';
import SearchBar from '../components/SearchBar';

const Committee= ({ openSidebar, setOpenSidebar }) => {

  const { committeeMatrix } = useContext(MatrixContext);

  const [removeCommittee, setRemoveCommittee] = useState(false);
  const [openSearchbar, setOpenSearchbar] = useState(false);

  const [searchTerm, setSearchTerm] = useState('');

    const filteredCommittees = searchTerm 
        ? committeeMatrix.filter(committee => 
            committee.committeeName.toLowerCase().includes(searchTerm.toLowerCase())
          )
        : committeeMatrix;
