import React, { useContext, useEffect, useRef, useState } from 'react';
import Popup from 'reactjs-popup';
import { AuthContext } from '../../contexts/AuthContext';
import { doc, updateDoc } from 'firebase/firestore';
import { webDb } from '../../utils/webFirebase';
import { allotrixDb, allotrixRealDb } from '../../utils/allotrixFirebase';
import { toast } from 'react-hot-toast';
import { AuditContext } from '../../contexts/AuditContext';
import { ref, update } from 'firebase/database';
import ToastMessage from '../ToastMessage';

const EditName = () => {

    const { user, encryptLocalData, decryptLocalData } = useContext(AuthContext);
    const { addLog } = useContext(AuditContext);

    const storedUserData = localStorage.getItem('user');
    const decryptedUserData = decryptLocalData(storedUserData);
    const storedAllotrixUserData = localStorage.getItem('allotrixUser');
    const decryptedAllotrixUserData = decryptLocalData(storedAllotrixUserData);
    const closeRef = useRef(null);

    const [name, setName] = useState(user?.name);
    const [error, setError] = useState(false);

    const updateName = async () => {
        try {
            if(name === "") {
                setError(true);
                return;
            } else {
                setError(false) ;
                const encryptedUserData = encryptLocalData({...decryptedUserData, name: name});
                localStorage.setItem('user', encryptedUserData);
                const encryptedAllotrixUserData = encryptLocalData({...decryptedAllotrixUserData, name: name});
                localStorage.setItem('allotrixUser', encryptedAllotrixUserData);
                await updateDoc(doc(webDb, "user_data", user?.uid), {
                    name: name
                });
                await updateDoc(doc(allotrixDb, "user_data", user?.uid), {
                    name: name
                });
                await update(ref(allotrixRealDb, `matrixData/${user.uid}/displayName`), {
                    displayName: name
                });
            }
            closeRef.current.click();
            toast.custom((t) => (
                <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} bg-[black] w-[420px] px-4 py-2 border border-[green] rounded-md`}>
                    <ToastMessage title={'Success!'} message={'Name updated successfully.'} error={false} />
                </div>
            ));
            addLog('User name was updated');
        } catch (error) {
            console.error("Error updating name", error);
            toast.custom((t) => (
                <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} bg-[black] w-[420px] px-4 py-2 border border-allotrix-std rounded-md`}>
                    <ToastMessage title={'Oops!'} message={'Failed to update name'} error={true} />
                </div>
            ));
        }
    }

    useEffect(() => {
        if(user) {
            setName(user?.name);
        }
    }, [user]);

    return (
        <Popup contentStyle={{ background: 'transparent', border: 'none', display:'flex', justifyContent: 'center', alignItems: 'center'}} overlayStyle={{background: 'rgba(0, 0, 0, .5)'}} trigger={<button className='bg-[#313236] border border-allotrix-std rounded-lg px-3 py-1 ml-10'>
            Change
        </button>} modal nested>
            {
                (close) => (
                    <div className='min-w-[700px] font-allotrix-font bg-[#232323] text-[white] rounded-lg hover:cursor-pointer lg:w-[500px] border-[1px] flex flex-col items-center border-solid border-allotrix-std py-4 px-10'>
                        <h2 className='text-center font-bold text-2xl my-3'>
                            Edit Name
                        </h2>
                        <label htmlFor="resetConfirm" className='mt-5 px-3 w-[90%]'>
                            <h3>
                                Enter new name
                            </h3>
                            <input value={name} onChange={(e) => setName(e.target.value)} type="text" placeholder={"Name"} className='w-full text-[black] px-3 py-2 rounded-md outline-none border-none mt-2' />
                            {
                                error && (
                                    <p className='text-allotrix-std text-sm mt-1'>
                                        Error: Name cannot be empty
                                    </p>
                                )
                            }
                        </label>
                        <aside className='flex w-[90%] gap-4 items-center px-3'>
                            <button ref={closeRef} onClick={() => close()} className='bg-allotrix-std w-[50%] rounded-lg px-8 py-2 my-5'>
                                Cancel
                            </button>
                            <button onClick={updateName} className='bg-allotrix-std w-[50%] rounded-lg px-8 py-2 my-5'>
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

export default EditName;
