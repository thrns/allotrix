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

  useEffect(() => {
    setOpenSidebar(true);
  }, [openSidebar]);

  return (
    <main className='bg-allotrix-setup font-allotrix-font min-h-[100vh] min-w-[667px] h-full w-full text-[white] overflow-y-scroll'>
      <section className="py-20 w-full px-8 flex flex-col gap-4">
        <div className='flex gap-2'>
          <Link to={'/addnewcommittee'} className='bg-[#242529] rounded-md py-3 px-5 text-center text-xl w-[45%]'>
            Add New committee
          </Link>
          <button onClick={() => setRemoveCommittee(true)} className='bg-[#242529] rounded-md py-3 px-5 text-xl w-[45%]'>
            Remove a committee
          </button>
          <button onClick={() => setOpenSearchbar(true)} className='bg-[#F5493F] rounded-md py-3 px-5 text-3xl w-[10%] flex items-center justify-center'>
            <IoSearch />
          </button>
        </div>
        <div className={openSearchbar ? 'block' : 'hidden'}>
          <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
