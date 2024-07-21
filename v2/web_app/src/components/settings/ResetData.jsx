import React, { useContext, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import Popup from 'reactjs-popup';
import { AuthContext } from '../../contexts/AuthContext';
import { ref, remove } from 'firebase/database';
import { allotrixDb, allotrixRealDb } from '../../utils/allotrixFirebase';
import { toast } from 'react-hot-toast';
import { AuditContext } from '../../contexts/AuditContext';
import { doc, updateDoc } from 'firebase/firestore';
import ToastMessage from '../ToastMessage';

const ResetData = () => {
    const navigate = useNavigate();

    const { user } = useContext(AuthContext);
    const { addLog } = useContext(AuditContext);

    const closeRef = useRef(null);

    const [confirm, setConfirm] = useState("");
    const [error, setError] = useState(false);

    const resetData = async () => {
        try {
            if(confirm === user.name) {
                setError(false);
                await remove(ref(allotrixRealDb, `matrixData/${user?.uid}`));
                await updateDoc(doc(allotrixDb, "user_data", user?.uid), {
                    spreadSheetLink: "",
                    matrixSpreadsheet: "",
                    allotmentMatrixSpreadsheet: "",
                    allotmentEmail: "",
                    automationPreference: "",
                    AllotmentEmailSubject: "",
                    reAllotmentEmailSubject: ""
                });
                closeRef.current.click();
                toast.custom((t) => (
                    <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} bg-[black] w-[420px] px-4 py-2 border border-[green] rounded-md`}>
                        <h3 className='font-bold font-allotrix-font-secondary text-allotrix-text text-lg'>
                            Success!
                        </h3>
                        <p className='font-allotrix-font-secondary text-[gray] text-sm mt-1'>
                            Data erased successfully
                        </p>
                        <ToastMessage title={'Success!'} message={'Data earsed successfully.'} error={false} />
                    </div>
                ));
                addLog('Setup data was erased');
                setTimeout(() => {
                    navigate("/"); 
                }, 1000);
            } else {
                setError(true);
            }
        } catch (error) {
            toast.custom((t) => (
                <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} bg-[black] w-[420px] px-4 py-2 border border-allotrix-std rounded-md`}>
                    <ToastMessage title={'Oops!'} message={'Failed to reset data'} error={true} />
                </div>
            ));
            console.error(`Error deleting node:`, error);
        }
    }

    return (
        <Popup contentStyle={{ background: 'transparent', border: 'none', display:'flex', justifyContent: 'center', alignItems: 'center'}} overlayStyle={{background: 'rgba(0, 0, 0, .5)'}} trigger={<button className='bg-[#313236] border border-[#313236] hover:border-allotrix-std rounded-lg px-4 py-1 w-[100px] ml-10'>
            Reset
        </button>} modal nested>
            {
                (close) => (
                    <div className='min-w-[600px] font-allotrix-font bg-[#232323] text-[white] rounded-lg hover:cursor-pointer lg:w-[500px] border-[1px] flex flex-col items-center border-solid border-allotrix-std py-4 px-10'>
                        <h2 className='text-center font-bold text-2xl my-3'>
                            Reset Data
                        </h2>
                        <p className='text-[#6D6969] text-sm text-center my-3'>
                            Doing so will permanently erase the data at this path, including sheets, committees, country matrix, automation preferences etc.
                        </p>
                        <label htmlFor="resetConfirm" className='mt-5 px-3'>
                            <h3>
                                Confirm that you want to delete this collection by typing: "{user?.name}"
                            </h3>
                            <input value={confirm} onChange={(e) => setConfirm(e.target.value)} type="text" placeholder={user?.name} className='w-full text-[black] px-3 py-1 rounded-md outline-none border-none mt-2' />
                            {
                                error && (
                                    <p className='text-allotrix-std text-sm mt-1'>
                                        Error: You didn't enter the text correctly
                                    </p>
                                )
                            }
                        </label>
                        <aside className='flex w-full gap-4 items-center px-3'>
                            <button ref={closeRef} onClick={() => close()} className='bg-allotrix-std w-[50%] rounded-lg px-8 py-2 my-5'>
                                Cancel
                            </button>
                            <button onClick={resetData} className='bg-allotrix-std w-[50%] rounded-lg px-8 py-2 my-5'>
                                Reset
                            </button>
                        </aside>
                    </div>
                )
            }
        </Popup>
    )
}

export default ResetData;
