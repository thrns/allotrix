import React, { useContext, useEffect, useState } from 'react';
import Popup from 'reactjs-popup';
import { AuthContext } from '../../contexts/AuthContext';
import { doc, getDoc } from 'firebase/firestore';
import { allotrixDb } from '../../utils/allotrixFirebase';

const CurrentEmailTemp = ({ reallotment }) => {

    const { user } = useContext(AuthContext);

    const [emailTemp, setEmailTemp] = useState("");

    useEffect(() => {
        if(user) {
            fetchEmailTemplate();
        }
    }, [user])

    const fetchEmailTemplate = async () => {
        try {
            const emailTempSnapshot = await getDoc(doc(allotrixDb, "user_html", user?.uid));
            if(emailTempSnapshot.exists()) {
                if(reallotment) {
                    setEmailTemp(emailTempSnapshot.data().reAllotmentHTML);
                } else {
                    setEmailTemp(emailTempSnapshot.data().allotmentHTML);
                }
            }
        } catch (error) {
            console.error('Error fetching email template', error);
        }
    }

    return (
        <Popup contentStyle={{ background: 'transparent', border: 'none', display:'flex', justifyContent: 'center', alignItems: 'center'}} overlayStyle={{background: 'rgba(0, 0, 0, .5)'}} trigger={<button className='bg-[#313236] border border-[#313236] hover:border-allotrix-std rounded-lg px-4 py-1 w-[100px] ml-10'>
            View
        </button>} modal nested>
            {
                (close) => (
                    <div className='min-w-[700px] font-allotrix-font bg-[#232323] text-[white] rounded-lg hover:cursor-pointer lg:w-[500px] border-[1px] flex flex-col items-center border-solid border-allotrix-std py-4 px-10'>
                        <header className='relative w-full'>
                            <h2 className='text-left font-bold text-2xl my-3'>
                                {
                                    reallotment ? (
                                        <>Current Re-allotment Email Template</>
                                    ) : (
                                        <>Current Allotment Email Template</>
                                    )
                                }
                            </h2>
                            <button onClick={() => close()} className='bg-allotrix-std -top-2 absolute right-0 rounded-lg px-8 py-1 my-5'>
                                Close
                            </button>
                        </header>
                        <iframe className='min-h-[25em] no-scrollbar h-fit w-full bg-allotrix-bg' srcDoc={emailTemp}/>
                    </div>
                )
            }
        </Popup>
    )
}

export default CurrentEmailTemp;
