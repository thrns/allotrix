import React, { useContext, useEffect, useRef, useState } from 'react';
import Delegates from '../components/verify-allotments/Delegates';
import SearchBar from '../components/SearchBar';
import { useNavigate, useParams } from 'react-router-dom';
import { AppContext } from '../contexts/AppContext';
import { LoaderContext } from '../contexts/LoaderContext';
import { AuthContext } from '../contexts/AuthContext';
import { CheckMatrix } from '../utils/CheckMatrix';
import { VerifyAllotContext } from '../contexts/VerifyAllotContext';
import Popup from 'reactjs-popup';
import Confirmation from '../components/Confirmation';
import { EmailContext } from '../contexts/EmailContext';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import ToastMessage from '../components/ToastMessage';


const VerifyAllotDelegates = ({ openSidebar, setOpenSidebar }) => {

    const { allotrixUser } = useContext(AppContext);
    const { delegates, fetchDelegatesForMailing } = useContext(VerifyAllotContext);
    const { loading } = useContext(LoaderContext);
    const { user } = useContext(AuthContext);
    const { sendAllotmentEmail } = useContext(EmailContext);

    const params = useParams();
    const { committeeName } = params;

    const [searchTerm, setSearchTerm] = useState(null);
    const [emailStatuses, setEmailStatuses] = useState([]);

    const closeRef = useRef(null);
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

    useEffect(() => {
        if (allotrixUser && committeeName) {
            fetchDelegatesForMailing(committeeName);
        }
    }, [allotrixUser, committeeName]);

    useEffect(() => {
        setOpenSidebar(true);
    }, [openSidebar]);

    useEffect(() => {
        setEmailStatuses(delegates.map(delegate => ({
            id: delegate[0],
            status: 'Not Sent'
        })));
    }, [delegates]);

    const filteredDelegates = searchTerm 
    ? delegates.filter(delegate => 
        delegate[0].toLowerCase().includes(searchTerm.toLowerCase()) ||
        delegate[1].toLowerCase().includes(searchTerm.toLowerCase()) ||
        delegate[5].toLowerCase().includes(searchTerm.toLowerCase())
      )
    : delegates;

    const sendManualAllotmentEmails = async () => {
        try {
            closeRef.current.click();

            if (committeeName.toLowerCase().includes('double')) {

                for (const [index, delegate] of delegates.entries()) {


{/*name, committee, country, reason, email, reallotment */}
                    if (delegate[11] !== "Sent") {
                        await sendAllotmentEmail(`${delegate[0]} and ${delegate[1]}`, delegate[7], delegate[8], delegate[10], [delegate[2], delegate[3]], false);
                        setEmailStatuses(prevStatuses =>
                            prevStatuses.map(status =>
                                status.id === delegate[0] ? { ...status, status: 'Sent' } : status
                            )
                        );
                        await axios.post(`${import.meta.env.VITE_BACKEND_APIS}/api/sheets/update-sheet`, {
                            sheet: allotrixUser.spreadSheetLink,
                            comName: committeeName,
                            comIndex: index + 2,
                            comData: [...delegate, new Date().toISOString(), "Sent"]
                        });
                    } 
                }
            } else {
                for (const [index, delegate] of delegates.entries()) {
                    if (delegate[8] !== "Sent") {

{/*name, committee, country, reason, email, reallotment */}

                        await sendAllotmentEmail(delegate[0], delegate[4], delegate[5],delegate[7], delegate[1], false);
                        setEmailStatuses(prevStatuses =>
                            prevStatuses.map(status =>
                                status.id === delegate[0] ? { ...status, status: 'Sent' } : status
                            )
                        );
                        await axios.post(`${import.meta.env.VITE_BACKEND_APIS}/api/sheets/update-sheet`, {
                            sheet: allotrixUser.spreadSheetLink,
                            comName: committeeName,
                            comIndex: index + 2,
                            comData: [...delegate, new Date().toISOString(), "Sent"]
                        });
                    }
                }
            }
            toast.custom(t => (
                <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} bg-[black] w-[420px] px-4 py-2 border border-[green] rounded-md`}>
                    <ToastMessage title={'Success!'} message={'Emails sent successfully'} error={false} />
                </div>
            ));
        } catch (error) {
            console.error("Error sending emails", error);
            toast.custom(t => (
                <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} bg-[black] w-[420px] px-4 py-2 border border-allotrix-std rounded-md`}>
                    <ToastMessage title={'Oops!'} message={'Failed to send emails'} error={true} />
                </div>
            ));
        }
    };
    

    return (
        <main className='bg-allotrix-setup font-allotrix-font min-h-[100vh] min-w-[667px] h-full w-full text-[white] overflow-y-scroll'>
            <section className="py-20 w-full px-8 flex flex-col gap-4">
                <div className='flex gap-4 w-full'>
                    <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
                    <Popup contentStyle={{ background: 'transparent', border: 'none', display:'flex', justifyContent: 'center', alignItems: 'center'}} overlayStyle={{background: 'rgba(0, 0, 0, .5)'}} trigger={<button className='bg-allotrix-std rounded-md w-[20%] text-lg'>
                        Send Mails
                    </button>} modal nested>
                        {
                            (close) => (
                                <>
                                    <button ref={closeRef} onClick={() => close()} className='hidden'>
                                        Close
                                    </button>
                                    <Confirmation title={"Are you sure to send allotment emails to these delegates?"} onNo={() => close()} onYes={sendManualAllotmentEmails} />
                                </>
                            )
                        }
                    </Popup>
                </div>
                <div className="bg-[#232323] px-8 py-1 min-h-[25px] rounded-lg flex justify-between gap-5 items-center">
                    <article className="text-[#ffffff] text-lg w-[20%] text-center" >
                        Name
                    </article>
                    <article className="text-[#ffffff] text-lg w-[20%] text-center">
                        Email
                    </article>
                    <article className="text-[#ffffff] text-lg w-[20%] text-center" >
                        Pertinency
                    </article>
                    <article className="text-[#ffffff] text-lg w-[20%] text-center" >
                        Committee
                    </article>
                    <article className="text-[#ffffff] text-lg w-[20%] text-center">
                        Country
                    </article>
                    <article className="text-[#ffffff] text-lg w-[20%] text-center">
                        Status
                    </article>
                </div>
                {
                    loading ? (
                        <h2 className='text-center text-[gray]'>
                            Fetching Delegates...
                        </h2>
                    )  : (
                        filteredDelegates.map((delegate, index) => (
                            <Delegates 
                                key={index} 
                                delegate={delegate} 
                                committeeName={committeeName} 
                                delegateIndex={index + 2} 
                                emailStatus={emailStatuses.find(status => status.id === delegate[0])?.status || 'Not Sent'}
                            />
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
                    !loading && filteredDelegates.length === 0 && (
                        <h2 className='text-center text-[gray]'>
                            No delegates found
                        </h2>
                    )
                }
            </section>
        </main>
    );
}

export default VerifyAllotDelegates;
