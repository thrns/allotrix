import { doc, getDoc, updateDoc } from 'firebase/firestore';
import React, { useContext, useEffect, useRef, useState } from 'react';
import Popup from 'reactjs-popup';
import { allotrixDb } from '../../utils/allotrixFirebase';
import { FaArrowLeft, FaArrowRight, FaCheck } from 'react-icons/fa';
import { AuthContext } from '../../contexts/AuthContext';
import { AuditContext } from '../../contexts/AuditContext';
import { toast } from 'react-hot-toast';
import ToastMessage from '../ToastMessage';

const NewEmailTemp = ({ reallotment }) => {

    const { user } = useContext(AuthContext);
    const { addLog } = useContext(AuditContext);

    const [emailTemps, setEmailTemps] = useState({});
    const [currentIndex, setCurrentIndex] = useState(0);
    const [selectedTemp, setSelectedTemp] = useState(null);

    const closeRef = useRef(null);

    const keys = Object.keys(emailTemps);
    const currentKey = keys[currentIndex];
    const currentValue = emailTemps[currentKey]; 

    useEffect(() => {
        fetchEmailTemplates();
    }, []);

    const fetchEmailTemplates = async () => {
        try {
            const emailTempSnapshot = await getDoc(doc(allotrixDb, "email_templates", `${reallotment ? "re-allotment-email-templates": "allotment-email-templates"}`, "free", "templates"));

            if(emailTempSnapshot.exists()) {
                setEmailTemps(emailTempSnapshot.data());
            }
        } catch (error) {
            console.error("Error fetching templates:", error);
        }
    };

    const updateEmailTemplate = async () => {
        try {
            await updateDoc(doc(allotrixDb, "user_html", user?.uid), {
                [reallotment ? "reAllotmentHTML" : "allotmentHTML"]: `${selectedTemp}`
            });
            closeRef.current.click();
            toast.custom((t) => (
                <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} bg-[black] w-[420px] px-4 py-2 border border-[green] rounded-md`}>
                    <ToastMessage title={'Success!'} message={reallotment ? 'Reallotment Email template updated successfully': 'Allotment Email template updated successfully'} error={false} />
                </div>
            ));
            addLog('Email template was updated');
        } catch (error) {
            console.error('Error updating email template', error);  
            toast.custom((t) => (
                <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} bg-[black] w-[420px] px-4 py-2 border border-allotrix-std rounded-md`}>
                    <ToastMessage title={'Oops!'} message={'Failed to update email template'} error={true} />
                </div>
            )); 
        }
    }

    const handleNext = () => {
        if (currentIndex < keys.length - 1) {
            setCurrentIndex(currentIndex + 1);
            setSelectedTemp(null);
        }
    };

    const handlePrev = () => {
        if (currentIndex > 0) {
            setCurrentIndex(currentIndex - 1);
            setSelectedTemp(null);
        }
    };

    return (
        <Popup contentStyle={{ background: 'transparent', border: 'none', display:'flex', justifyContent: 'center', alignItems: 'center'}} overlayStyle={{background: 'rgba(0, 0, 0, .5)'}} trigger={<button className='bg-[#313236] border border-[#313236] hover:border-allotrix-std rounded-lg px-4 py-1 w-[100px] ml-10'>
            Choose
        </button>} modal nested>
            {
                (close) => (
                    <div className='min-w-[740px] max-h-[550px] font-allotrix-font bg-[#232323] text-[white] rounded-lg hover:cursor-pointer border-[1px] flex flex-col items-center border-solid border-allotrix-std py-4 px-10 overflow-y-auto '>
                        <h2 className='text-center font-bold text-2xl my-3'>
                            {
                                reallotment ? (
                                    <>Select New Reallotment Email Template</>
                                ) : (
                                    <>Select New Allotment Email Template</>
                                )
                            }
                        </h2>
                        <section className='flex flex-col w-full justify-center align-center gap-2 p-4 text-[#fff]'>
                            <div className='flex gap-2 w-full justify-between text-xl'>
                                <button onClick={handlePrev}>
                                    <FaArrowLeft />
                                </button>
                                <h3>{currentKey}</h3>
                                <button onClick={handleNext}>
                                    <FaArrowRight />
                                </button>
                            </div>
                            <iframe className='min-h-[25em] h-fit w-full bg-allotrix-bg' srcDoc={currentValue} />
                            <div className='flex justify-between align-center'>
                                <h3 className='text-md p-2'>
                                    {
                                        reallotment ? (
                                            <>Choose a reallotment email template</>
                                        ) : (
                                            <>Choose an allotment email template</>
                                        )
                                    }
                                </h3>
                                <button onClick={() => setSelectedTemp(currentValue)} className={`${selectedTemp ? 'bg-[green]': 'bg-allotrix-std'} rounded-lg px-8 py-1`}>
                                    {
                                        selectedTemp ? (
                                            <FaCheck />
                                        ) : (
                                            <>
                                                Select
                                            </>
                                        )
                                    }
                                </button>
                            </div>
                        </section>
                        <aside className='flex w-[90%] gap-4 items-center px-3'>
                            <button ref={closeRef} onClick={() => {close(); setSelectedTemp(null)}} className='bg-allotrix-std w-[50%] rounded-lg px-8 py-2 my-5'>
                                Cancel
                            </button>
                            <button onClick={updateEmailTemplate} className='bg-allotrix-std w-[50%] rounded-lg px-8 py-2 my-5'>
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

export default NewEmailTemp;
