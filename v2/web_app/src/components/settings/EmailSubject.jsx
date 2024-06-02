import React, { useContext, useEffect, useRef, useState } from 'react';
import Popup from 'reactjs-popup';
import { AppContext } from '../../contexts/AppContext';
import { AuditContext } from '../../contexts/AuditContext';
import { toast } from 'react-hot-toast';
import { doc, updateDoc } from 'firebase/firestore';
import { allotrixDb } from '../../utils/allotrixFirebase';
import ToastMessage from '../ToastMessage';
import { AuthContext } from '../../contexts/AuthContext';

const EmailSubject = ({ reallotment }) => {

    const { encryptLocalData } = useContext(AuthContext);
    const { allotrixUser } = useContext(AppContext);
    const { addLog } = useContext(AuditContext);

    const closeRef = useRef(null);

    const [subject, setSubject] = useState(() => reallotment ? allotrixUser?.reAllotmentEmailSubject : allotrixUser?.AllotmentEmailSubject);
    const [error, setError] = useState(false);

    const updateEmailSubject = async () => {
        try {
            if(subject === "") {
                setError(true);
                return;
            } else {
                const encryptedData = encryptLocalData({...allotrixUser, [reallotment ? "reAllotmentEmailSubject": "AllotmentEmailSubject"]: subject});
                localStorage.setItem('allotrixUser', encryptedData);
                setError(false) ;
                await updateDoc(doc(allotrixDb, "user_data", allotrixUser?.uid), {
                    [reallotment ? "reAllotmentEmailSubject": "AllotmentEmailSubject"]: subject
                });
            }
            closeRef.current.click();
            toast.custom((t) => (
                <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} bg-[black] w-[420px] px-4 py-2 border border-[green] rounded-md`}>
                    <ToastMessage title={'Success!'} message={reallotment ? 'Reallotment Email Subject updated successfully' : 'Allotment Email Subject updated successfully'} error={false} />
                </div>
            ));
            addLog('Email subject was updated');
        } catch (error) {
            console.error("Error updating subject", error);
            toast.custom((t) => (
                <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} bg-[black] w-[420px] px-4 py-2 border border-allotrix-std rounded-md`}>
                    <ToastMessage title={'Oops!'} message={'Failed to update email subject'} error={true} />
                </div>
            ));
        }
    }

    useEffect(() => {
        if(allotrixUser) {
            setSubject(() => reallotment ? allotrixUser?.reAllotmentEmailSubject : allotrixUser?.AllotmentEmailSubject);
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
                            {
                                reallotment ? (
                                    <>Edit Reallotment Email Subject</>
                                ) : (
                                    <>Edit Allotment Email Subject </>
                                )
                            }
                            Edit Subject
                        </h2>
                        <label htmlFor="resetConfirm" className='mt-5 px-3 w-[90%]'>
                            <h3>
                                Enter new subject
                            </h3>
                            <input value={subject} onChange={(e) => setSubject(e.target.value)} type="text" placeholder={"Email Subject"} className='w-full text-[black] px-3 py-2 rounded-md outline-none border-none mt-2' />
                            {
                                error && (
                                    <p className='text-allotrix-std text-sm mt-1'>
                                        Error: Email subject cannot be empty
                                    </p>
                                )
                            }
                        </label>
                        <aside className='flex w-[90%] gap-4 items-center px-3'>
                            <button ref={closeRef} onClick={() => close()} className='bg-allotrix-std w-[50%] rounded-lg px-8 py-2 my-5'>
                                Cancel
                            </button>
                            <button onClick={updateEmailSubject} className='bg-allotrix-std w-[50%] rounded-lg px-8 py-2 my-5'>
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

export default EmailSubject;
