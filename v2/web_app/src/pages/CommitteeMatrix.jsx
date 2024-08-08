import React, { useContext, useEffect, useState } from 'react';
import MatrixCommitteeItem from '../components/matrix/MatrixCommitteeItem';
import SearchBar from '../components/SearchBar';
import { MatrixContext } from '../contexts/MatrixContext';
import { useNavigate } from 'react-router-dom';
import { CheckMatrix } from '../utils/CheckMatrix';
import { AuthContext } from '../contexts/AuthContext';

const CommitteeMatrix = ({ openSidebar, setOpenSidebar }) => {

    const { committeeMatrix } = useContext(MatrixContext);
    const { user } = useContext(AuthContext);

    const [searchTerm, setSearchTerm] = useState(null);

    const filteredCommittees = searchTerm 
        ? committeeMatrix.filter(committee => 
            committee.committeeName.toLowerCase().includes(searchTerm.toLowerCase())
          )
        : committeeMatrix;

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
    console.log(filteredCommittees)
    return (
        <main className='bg-allotrix-setup font-allotrix-font min-h-[100vh] md:min-w-[667px] h-full w-full text-[white] overflow-y-scroll'>
            <section className="py-20 w-full md:px-8 px-3 flex flex-col gap-4">
                <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
                {/* <div className="flex flex-col p-10 gap-4 bg-[#18191B] rounded-lg">
                    {
                        filteredCommittees.map((committee, index) => (
                            <MatrixCommitteeItem key={index} name={committee.committeeName} size={committee.leastPertinent?.length + committee.moderatelyPertinent?.length + committee.mostPertinent?.length} />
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
                </div> */}
               <div className="flex flex-col p-10 gap-4 bg-[#18191B] rounded-lg">
  {
    Object.entries(filteredCommittees).map(([key, committee], index) => (
      <MatrixCommitteeItem 
        key={index} 
        name={key} // Pass the committee name as key
        size={(committee.leastPertinent?.length || 0) + (committee.moderatelyPertinent?.length || 0) + (committee.mostPertinent?.length || 0)} 
      />
    ))
  }
  {
    Object.keys(filteredCommittees).length === 0 && searchTerm && (
      <h2 className='text-center text-[gray]'>
        Committees of name <strong>"{searchTerm}"</strong> not found
      </h2>
    )
  }
  {
    Object.keys(filteredCommittees).length === 0 && !searchTerm && (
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

export default CommitteeMatrix;
