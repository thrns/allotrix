import React, { useState,useContext } from 'react';
import { BiDotsVerticalRounded } from 'react-icons/bi';
import Popup from 'reactjs-popup';
import { useNavigate,useLocation } from 'react-router-dom';
import { AuthContext } from '../../contexts/AuthContext';
import { Link } from 'react-router-dom';
import '../../styles/committee.css';
import cross from '../../assets/cross.svg';
import search from '../../assets/searchIcon.svg'

const CommitteeList = ({ committees ,countryMat}) => {
  const { user } = useContext(AuthContext);
  const navigate=useNavigate();
  const userName=user?.displayName;
  const [searchInput, setSearchInput] = useState('');


  const filteredCommittees = committees.filter(committee =>
      committee.name.toLowerCase().includes(searchInput.toLowerCase())
  );
