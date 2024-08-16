import React, { useContext, useEffect, useState } from 'react';
import ReallotmentCommitteeMatrix from '../components/reallotment/ReallotmentCommitteeMatrix';
import SearchBar from '../components/SearchBar';
import { MatrixContext } from '../contexts/MatrixContext';
import { useNavigate } from 'react-router-dom';
import { CheckMatrix } from '../utils/CheckMatrix';
import { AuthContext } from '../contexts/AuthContext';

const Reallotment = ({ openSidebar, setOpenSidebar }) => {

    const { committeeMatrix } = useContext(MatrixContext);
    const { user } = useContext(AuthContext);

    const [searchTerm, setSearchTerm] = useState(null);

    const filteredCommittees = searchTerm 
        ? Object.entries(committeeMatrix).filter(([key, committee]) =>
            key.toLowerCase().includes(searchTerm.toLowerCase())
          )
        : Object.entries(committeeMatrix);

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

        checkUserMatrix();
    }, []);

    return (
        <main className='bg-allotrix-setup font-allotrix-font min-h-[100vh] md:min-w-[667px] h-full w-full text-[white] overflow-y-scroll'>
            <section className="py-20 w-full md:px-8 px-3 flex flex-col gap-4">
                <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
                <div className="flex flex-col p-10 gap-4 bg-[#18191B] rounded-lg">
                    {
                        filteredCommittees.map(([key, committee], index) => (
                            <ReallotmentCommitteeMatrix 
                                key={index} 
                                name={key} 
                                size={(committee.leastPertinent ? committee.leastPertinent.length : 0) 
                                      + (committee.moderatelyPertinent ? committee.moderatelyPertinent.length : 0) 
                                      + (committee.mostPertinent ? committee.mostPertinent.length : 0)} 
                            />
                        ))
                    }
                    {
                        filteredCommittees.length === 0 && searchTerm && (
                            <h2 className='text-center text-[gray]'>
                                Committees of name <strong>"{searchTerm}"</strong> not found
                            </h2>
                        )
                    }
                    {
                        filteredCommittees.length === 0 && !searchTerm && (
                            <h2 className='text-center text-[gray]'>
                                Fetching Committees...
                            </h2>
                        )
                    }
                </div>
            </section>
        </main>
    )
}

export default Reallotment;
