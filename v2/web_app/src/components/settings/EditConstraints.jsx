import { get, ref, update } from 'firebase/database';
import React, { useContext, useEffect, useRef, useState } from 'react';
import Popup from 'reactjs-popup';
import { allotrixRealDb } from '../../utils/allotrixFirebase';
import { AuthContext } from '../../contexts/AuthContext';
import { toast } from 'react-hot-toast';
import { AuditContext } from '../../contexts/AuditContext';
import ToastMessage from '../ToastMessage';

const EditConstraints = () => {

    const { user } = useContext(AuthContext);
    const { addLog } = useContext(AuditContext);

    const [pertinency, setPertinency] = useState({
        mostPertinent: '',
        moderatelyPertinent: '',
        leastPertinent: ''
    });

    const closeRef = useRef(null);

    const handleInputChange = (event) => {
        setPertinency({
            ...pertinency,
            [event.target.name]: event.target.value
        });
    }

    const updateConstraints = async () => {
        const nodeRef = ref(allotrixRealDb, `matrixData/${user.uid}/constraints`);
        try {
            await update(nodeRef, {
                mostPertinent: pertinency.mostPertinent,
                moderatelyPertinent: pertinency.moderatelyPertinent,
                leastPertinent: pertinency.leastPertinent
            });
            closeRef.current.click();
            toast.custom((t) => (
                <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} bg-[black] w-[420px] px-4 py-2 border border-[green] rounded-md`}>
                    <ToastMessage title={'Success!'} message={'Updated pertinency constraints successfully'} error={false} />
                </div>
            ));
            addLog(`Updated pertinency constraints`);
        } catch (error) {
            console.error('Error updating constraints:', error);
            toast.custom((t) => (
                <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} bg-[black] w-[420px] px-4 py-2 border border-allotrix-std rounded-md`}>
                    <ToastMessage title={'Oops!'} message={'Failed to update constraints'} error={true} />
                </div>
            ));
        }
    }

    useEffect(() => {
        const fetchConstraints = async () => {
            const nodeRef = ref(allotrixRealDb, `matrixData/${user.uid}/constraints`);
            try {
                const snapshot = await get(nodeRef);
                if(snapshot.exists()) {
                    const data = snapshot.val();
                    setPertinency({
                        mostPertinent: data.mostPertinent,
                        moderatelyPertinent: data.moderatelyPertinent,
                        leastPertinent: data.leastPertinent
                    });
                }
            } catch (error) {
                console.error('Error fetching constraints:', error);
            }
        }

        if(user) {
            fetchConstraints();
        }
    }, [user]);

    return (
        <Popup contentStyle={{ background: 'transparent', border: 'none', display:'flex', justifyContent: 'center', alignItems: 'center'}} overlayStyle={{background: 'rgba(0, 0, 0, .5)'}} trigger={<button className='bg-[#313236] border border-[#313236] hover:border-allotrix-std rounded-lg px-4 py-1 w-[100px] ml-10'>
            Edit
        </button>} modal nested>
            {
                (close) => (
                    <div className='min-w-[700px] font-allotrix-font bg-[#232323] text-[white] rounded-lg hover:cursor-pointer border-[1px] flex flex-col items-center border-solid border-allotrix-std py-4 px-10'>
                        <h2 className='text-center font-bold text-2xl my-3'>
                            Edit Constraints
                        </h2>
                        <div className='px-5 py-6'>
                            <article className='flex items-center gap-6 mt-7 w-full'>
                                <h3 className='w-[50%] text-xl text-[white]'>
                                    Most Pertinent
                                </h3>
                                <h4 className='w-[10%] text-xl text-[white]'>
                                    -&gt;
                                </h4>
                                <input name='mostPertinent' className='border-none text-[black] w-[40%] outline-none text-lg px-2 py-[8px] rounded-md' onChange={handleInputChange} value={pertinency.mostPertinent} placeholder={'0'} type="text" />
                            </article>
                            <article className='flex items-center gap-6 mt-7 w-full'>
                                <h3 className='w-[50%] text-xl text-[white]'>
                                    Moderately Pertinent
                                </h3>
                                <h4 className='w-[10%] text-xl text-[white]'>
                                    -&gt;
                                </h4>
                                <input name='moderatelyPertinent' className='border-none text-[black] w-[40%] outline-none text-lg px-2 py-[8px] rounded-md' onChange={handleInputChange} value={pertinency.moderatelyPertinent} placeholder={'0'} type="text" />
                            </article>
                            <article className='flex items-center gap-6 mt-7 w-full'>
                                <h3 className='w-[50%] text-xl text-[white]'>
                                    Least Pertinent
                                </h3>
                                <h4 className='w-[10%] text-xl text-[white]'>
                                    -&gt;
                                </h4>
                                <input name='leastPertinent' className='border-none text-[black] w-[40%] outline-none text-lg px-2 py-[8px] rounded-md' onChange={handleInputChange} value={pertinency.leastPertinent} placeholder={'0'} type="text" />
                            </article>
                        </div>
                        <aside className='flex w-[90%] gap-4 items-center'>
                            <button ref={closeRef} onClick={() => close()} className='bg-allotrix-std w-[50%] rounded-lg px-8 py-2 my-5'>
                                Cancel
                            </button>
                            <button onClick={updateConstraints} className='bg-allotrix-std w-[50%] rounded-lg px-8 py-2 my-5'>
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

export default EditConstraints;
