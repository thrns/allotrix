import React, { useContext, useEffect, useRef, useState } from 'react';
import Popup from 'reactjs-popup';
import { AppContext } from '../../contexts/AppContext';
import { AuditContext } from '../../contexts/AuditContext';
import { toast } from 'react-hot-toast';
import { doc, updateDoc } from 'firebase/firestore';
import { allotrixDb } from '../../utils/allotrixFirebase';
import ToastMessage from '../ToastMessage';
import { AuthContext } from '../../contexts/AuthContext';

const AllotEmailID = () => {

    const { decryptLocalData, encryptLocalData } = useContext(AuthContext);
    const { allotrixUser } = useContext(AppContext);
    const { addLog } = useContext(AuditContext);

    const storedData = localStorage.getItem('allotrixUser');
    const decryptedData = decryptLocalData(storedData);
    const closeRef = useRef(null);

    const [emailID, setEmailID] = useState(allotrixUser?.allotmentEmail);
    const [error, setError] = useState(false);

    const updateAllotmentEmailID = async () => {
        try {
            if(emailID === "") {
                setError(true);
                return;
            } else {
                setError(false) ;
                const encryptedData = encryptLocalData({...decryptedData, allotmentEmail: emailID});
                localStorage.setItem('allotrixUser', encryptedData);
                await updateDoc(doc(allotrixDb, "user_data", allotrixUser?.uid), {
                    allotmentEmail: emailID
                });
            }
            closeRef.current.click();
            toast.custom((t) => (
                <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} bg-[black] w-[420px] px-4 py-2 border border-[green] rounded-md`}>
                    <ToastMessage title={'Success!'} message={'Allotment Email ID updated successfully'} error={false} />
                </div>
            ));
            addLog('Email subject was updated');
        } catch (error) {
            console.error("Error updating subject", error);
            toast.custom((t) => (
                <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} bg-[black] w-[420px] px-4 py-2 border border-allotrix-std rounded-md`}>
                    <ToastMessage title={'Oops!'} message={'Failed to update allotment email ID'} error={true} />
                </div>
            ));
        }
    }

    useEffect(() => {
        if(allotrixUser) {
            setEmailID(allotrixUser?.allotmentEmail);
        }
    }, [allotrixUser]);

    return (
        <Popup contentStyle={{ background: 'transparent', border: 'none', display:'flex', justifyContent: 'center', alignItems: 'center'}} overlayStyle={{background: 'rgba(0, 0, 0, .5)'}} trigger={<button className='bg-[#313236] border border-[#313236] hover:border-allotrix-std rounded-lg px-4 py-1 w-[100px] ml-10'>
            Edit
        </button>} modal nested>
            {
                (close) => (
                    <div className='min-w-[700px] font-allotrix-font bg-[#232323] text-[white] rounded-lg hover:cursor-pointer lg:w-[500px] border-[1px] flex flex-col items-center border-solid border-allotrix-std py-4 px-10'>
                        <h2 className='text-center font-bold text-2xl my-3'>
                            Edit Alloment Email ID
                        </h2>
                        <label htmlFor="resetConfirm" className='mt-5 px-3 w-[90%]'>
                            <h3>
                                Enter new email ID
                            </h3>
                            <input value={emailID} onChange={(e) => setEmailID(e.target.value)} type="email" placeholder={"Email ID"} className='w-full text-[black] px-3 py-2 rounded-md outline-none border-none mt-2' />
                            {
                                error && (
                                    <p className='text-allotrix-std text-sm mt-1'>
                                        Error: Email ID cannot be empty
                                    </p>
                                )
                            }
                        </label>
                        <aside className='flex w-[90%] gap-4 items-center px-3'>
                            <button ref={closeRef} onClick={() => close()} className='bg-allotrix-std w-[50%] rounded-lg px-8 py-2 my-5'>
                                Cancel
                            </button>
                            <button onClick={updateAllotmentEmailID} className='bg-allotrix-std w-[50%] rounded-lg px-8 py-2 my-5'>
                                Update
                            </button>
                        </aside>
                        <h4 className='p-2 border-2 border-allotrix-std rounded-lg border-l-[22px] my-9'>
                            <strong>Note: </strong>It may take sometime for your profile to reflect changes
                        </h4>
                    </div>
                )
            }
        </Popup>
    )
}

export default AllotEmailID;
