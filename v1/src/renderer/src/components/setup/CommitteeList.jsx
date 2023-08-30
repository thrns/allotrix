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

  const erase = () => {
    setSearchInput('');
  }

   
  const displayCommittee=(index)=>{
    navigate(`/matrixcom`,{ state: {index:index} });
    //console.log(key);
  };

  return (
    <div className="flex flex-col ml-20 p-10 gap-4 bg-allotrix-bg rounded-lg">
      <div className='bg-allotrix-bg flex flex-row w-full ml-[] h-[12vh] mt-[20px] p-3 mb-[40px] pr-1.4 gap-[2px] border border-[1px] border-white rounded-[12px] items-center'>
      <img src = { search } className='searchIcon mr-[9px] w-[5.9vh]' /> 
      <input
        type="text"
        id="search-input"
        value={searchInput} onChange={e => setSearchInput(e.target.value)}
        className="search-input h-[8vh] pr-3 mr-4 p-4 w-full bg-allotrix-setup rounded-lg placeholder-allotrix-bg"
