import React, { useContext, useEffect, useState } from 'react';
import { IoSearch } from "react-icons/io5";
import CommitteeItem from '../components/committee/CommitteeItem';
import { MatrixContext } from '../contexts/MatrixContext';
import { Link, useNavigate } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import { AuthContext } from '../contexts/AuthContext';
import { CheckMatrix } from '../utils/CheckMatrix';

const Committee = ({ openSidebar, setOpenSidebar }) => {

  const { committeeMatrix } = useContext(MatrixContext);
  const { user } = useContext(AuthContext);

  const [removeCommittee, setRemoveCommittee] = useState(false);
  const [openSearchbar, setOpenSearchbar] = useState(false);
  const [searchTerm, setSearchTerm] = useState(null);

  // Ensure committeeMatrix is an object, then convert to an array of entries (name + data)
  const filteredCommittees = searchTerm && typeof committeeMatrix === 'object'
    ? Object.entries(committeeMatrix).filter(([name, committee]) => 
        name.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : Object.entries(committeeMatrix || {}); // Convert object to array of entries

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
    };

    checkUserMatrix();
  }, [user, navigate]);

