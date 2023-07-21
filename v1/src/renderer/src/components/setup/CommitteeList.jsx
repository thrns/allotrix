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

        // value={searchTerm}
        // onChange={handleSearchChange}
        placeholder="Search for committee"
      />
      <button className='w-[9vh] h-[7vh] rounded-lg bg-[#EF4036] p-1 flex items-center justify-center'>
        <img src={cross} className='w-8 h-8' alt="Clear Search" onClick={erase} />
        </button>

      </div>
      {filteredCommittees.map((committee, index) => (
        <Link to = {`/allotments/${committee.name}`}> 
        <div key={index} onClick={countryMat? ()=>displayCommittee(index): undefined} className="bg-allotrix-setup p-8 rounded-lg h-[12vh] w-96% flex justify-between items-center border border-allotrix-std transform transition duration-300 hover:scale-105">
          <span className="committeeText text-allotrix-text text-2xl font-bold" >{committee.name}</span>
          <div>
          <span className="committeeSize text-allotrix-text mt-1 align items-center text-lg">Committee Size: {committee.size}</span>
          {countryMat && (
                        <Popup trigger={<button className='text-allotrix-text ml-4'>
                        <BiDotsVerticalRounded className='text-2xl' />
                        </button>}>
                            {
                                (close) => (
                                    <aside className='rounded-md bg-allotrix-setup w-[100px] text-allotrix-text border border-solid border-allotrix-std flex flex-col items-center p-2 gap-2'>
                                        <button onClick={()=>handleClick(committee.name)} className='text-[white] rounded-md py-[5px]'>
                                            View Live
                                        </button>
                                    </aside>
                                )
                            }
                        </Popup>
                    )}
          </div>
        </div>
        </Link>
      ))}
    </div>
  );
};

export default CommitteeList;
