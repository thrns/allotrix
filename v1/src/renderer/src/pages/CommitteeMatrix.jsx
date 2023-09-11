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
        : committeeMatrix;

    useEffect(() => {
        setOpenSidebar(true);
    }, [openSidebar]);

    return (
        <main className='bg-allotrix-setup font-allotrix-font min-h-[100vh] min-w-[667px] h-full w-full text-[white] overflow-y-scroll'>
            <section className="py-20 w-full px-8 flex flex-col gap-4">
                <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
                <div className="flex flex-col p-10 gap-4 bg-[#18191B] rounded-lg">
                    {
                        filteredCommittees.map((committee, index) => (
                            <MatrixCommitteeItem key={index} name={committee.committeeName} size={committee.leastPertinent.length + committee.moderatelyPertinent.length + committee.mostPertinent.length} />
                        ))
                    }
                    {
                        filteredCommittees.length === 0 && (
                        <h2 className='text-center text-[gray]'>
                            Committees of name <strong>"{searchTerm}"</strong> not found
                        </h2>
                        )
                    }
                </div>
            </section>
        </main>
    )
}

export default CommitteeMatrix;
