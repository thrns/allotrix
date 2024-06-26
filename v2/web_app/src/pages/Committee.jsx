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

  return (
    <main className='bg-allotrix-setup font-allotrix-font min-h-[100vh] md:min-w-[667px] h-full w-full text-[white] overflow-y-scroll'>
      <section className="py-20 w-full md:px-8 px-3 flex flex-col gap-4">
        <div className='flex flex-col md:flex-row gap-2'>
          <Link to={'/addnewcommittee'} className='bg-[#242529] rounded-md py-3 px-5 text-center text-xl md:w-[45%]'>
            Add New committee
          </Link>
          <button onClick={() => setRemoveCommittee(!removeCommittee)} className='bg-[#242529] rounded-md py-3 px-5 text-xl md:w-[45%]'>
            Remove a committee
          </button>
          <button onClick={() => setOpenSearchbar(!openSearchbar)} className='bg-[#F5493F] rounded-md py-3 px-5 hidden md:flex text-3xl w-[10%] items-center justify-center'>
            <IoSearch />
          </button>
        </div>
        <div className={openSearchbar ? 'block' : 'md:hidden block'}>
          <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        </div>
        <div className="flex flex-col p-10 gap-4 bg-[#18191B] rounded-lg">
          {
            filteredCommittees.length > 0 ? (
              filteredCommittees.map(([committeeName, committeeData]) => (
                <CommitteeItem 
                  key={committeeName} 
                  name={committeeName} 
                  size={(committeeData.leastPertinent?.length || 0) + 
                        (committeeData.moderatelyPertinent?.length || 0) + 
                        (committeeData.mostPertinent?.length || 0)} 
                  removeCommittee={removeCommittee} 
                  setRemoveCommittee={setRemoveCommittee} 
                />
              ))
            ) : (
              <h2 className='text-center text-[gray]'>
                {searchTerm ? `Committees of name "${searchTerm}" not found` : 'Fetching Committees...'}
              </h2>
            )
          }
        </div>
      </section>
    </main>
  );
};

export default Committee;
