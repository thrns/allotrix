import React, { useContext, useEffect, useState } from 'react';
import Delegates from '../components/reallotment/Delegates';
import SearchBar from '../components/SearchBar';
import { useNavigate, useParams } from 'react-router-dom';
import { AppContext } from '../contexts/AppContext';
import { ReallotContext } from '../contexts/ReallotContext';
import { LoaderContext } from '../contexts/LoaderContext';
import { AuthContext } from '../contexts/AuthContext';
import { CheckMatrix } from '../utils/CheckMatrix';
import Loader from '../components/Loader';

const ReallotDelegates = ({ openSidebar, setOpenSidebar }) => {

    const { allotrixUser } = useContext(AppContext);
    const { delegates, fetchDelegatesForReallotment } = useContext(ReallotContext);
    const { loading } = useContext(LoaderContext);
    const { user } = useContext(AuthContext);

    const params = useParams();
    const { committeeName } = params;

    const [searchTerm, setSearchTerm] = useState('');

    const navigate = useNavigate();

    useEffect(() => {
        const checkUserMatrix = async () => {
            if (user) {
                const res = await CheckMatrix(user);
                if (res === false) {
                    navigate("/setup");
                }
            }
        }

        checkUserMatrix();
    }, []);

    useEffect(() => {
        if (allotrixUser && committeeName) {
            fetchDelegatesForReallotment(committeeName);
        }
    }, [allotrixUser, committeeName]);

    useEffect(() => {
        setOpenSidebar(true);
    }, [openSidebar]);

    const filteredDelegates = searchTerm 
    ? delegates.filter(delegate => 
        delegate[0].toLowerCase().includes(searchTerm.toLowerCase()) ||
        delegate[1].toLowerCase().includes(searchTerm.toLowerCase()) ||
        delegate[5].toLowerCase().includes(searchTerm.toLowerCase())
      )
    : delegates;

    return (
        <main className='bg-allotrix-setup font-allotrix-font min-h-[100vh] md:min-w-[667px] h-full w-full text-[white] overflow-y-scroll'>
            {
                loading && (<Loader />)
            }
            <section className="py-20 w-full md:px-8 px-3 flex flex-col gap-4">
                <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
                <div className="bg-[#232323] hidden md:flex px-8 py-1 min-h-[25px] rounded-lg justify-between gap-5 items-center">
                    <article className="text-[#ffffff] text-lg w-[20%]" >
                        Name
                    </article>
                    <article className="text-[#ffffff] text-lg w-[35%] text-center">
                        Email
                    </article>
                    <article className="text-[#ffffff] text-lg w-[35%] text-center" >
                        Pertinency
                    </article>
                    <article className="text-[#ffffff] text-lg w-[15%] text-center" >
                        Committee
                    </article>
                    <article className="text-[#ffffff] text-lg w-[30%] text-center">
                        Country
                    </article>
                    <article className="text-[#ffffff] text-lg w-[5%] text-center">
                        Reallot
                    </article>
                </div>
                {
                    loading ? (
                        <h2 className='text-center text-[gray]'>
                            Fetching Delegates...
                        </h2>
                    ) : (
                        delegates.map((delegate, index) => (
                            <Delegates key={index} delegate={delegate} committeeName={committeeName} delegateIndex={index + 2} searchTerm={searchTerm} />
                        ))
                    )
                }
                {
                    !loading && filteredDelegates.length === 0 && searchTerm && (
                        <h2 className='text-center text-[gray]'>
                            Delegates of name <strong>"{searchTerm}"</strong> not found
                        </h2>
                    )
                }
                {
                    delegates.length === 0 && !loading && (
                        <h2 className='text-center text-[gray]'>
                            No delegates found
                        </h2>
                    )
                }
            </section>
        </main>
    );
}

export default ReallotDelegates;
