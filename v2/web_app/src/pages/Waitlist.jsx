import React, { useContext, useEffect, useState } from 'react';
import SearchBar from '../components/SearchBar';
import WaitDelegate from '../components/waitlist/WaitDelegate';
import { WaitlistContext } from '../contexts/WaitlistContext';
import { LoaderContext } from '../contexts/LoaderContext';
import { useNavigate } from 'react-router-dom';
import { CheckMatrix } from '../utils/CheckMatrix';
import { AuthContext } from '../contexts/AuthContext';
import Loader from '../components/Loader';

const Waitlist = () => {

    const { waitlisted, fetchWaitlistedDelegates } = useContext(WaitlistContext);
    const { loading } = useContext(LoaderContext);
    const { user } = useContext(AuthContext);

    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchWaitlistedDelegates();
    }, []);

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

    const filteredDelegates = searchTerm 
    ? waitlisted.filter(delegate => 
        delegate[0].toLowerCase().includes(searchTerm.toLowerCase()) ||
        delegate[1].toLowerCase().includes(searchTerm.toLowerCase()) ||
        delegate[2].toLowerCase().includes(searchTerm.toLowerCase()) ||
        delegate[3].toLowerCase().includes(searchTerm.toLowerCase())
      )
    : waitlisted;

    return (
        <main className='bg-allotrix-setup font-allotrix-font min-h-[100vh] md:min-w-[667px] h-full w-full text-[white] overflow-y-scroll'>
            {
                loading && <Loader />
            }
            <section className="py-20 w-full md:px-8 px-3 flex flex-col gap-4">
                <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
                <div className="flex flex-col md:p-10 p-3 gap-4 bg-[#18191B] rounded-lg">
                    {
                        waitlisted.map((delegate, index) => (
                            <WaitDelegate key={index} delegate={delegate} delegateIndex={index + 2} searchTerm={searchTerm} />
                        ))
                    }
                    {
                        filteredDelegates.length === 0 && searchTerm && (
                            <h2 className='text-center text-[gray]'>
                                Delegates of name <strong>"{searchTerm}"</strong> not found
                            </h2>
                        )
                    }
                    {
                        waitlisted.length === 0 && loading && (
                            <h2 className='text-center text-[gray]'>
                                Fetching Delegates...
                            </h2>
                        )
                    }
                    {
                        waitlisted.length === 0 && !loading && (
                            <h2 className='text-center text-[gray]'>
                                No delegates in waitlist
                            </h2>
                        )
                    }
                </div>
            </section>
        </main>
    )
}

export default Waitlist;
