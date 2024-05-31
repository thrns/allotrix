import { React, useContext, useEffect, useState, useRef } from 'react'
import { SetupContext } from '../../contexts/SetupContext';
import { AuthContext } from '../../contexts/AuthContext';
import { toast } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { AuditContext } from '../../contexts/AuditContext';
import axios from 'axios';
import { FaCheck } from 'react-icons/fa';
import ToastMessage from '../ToastMessage';



const FinishingPage = () => {

    const navigate = useNavigate();
    const { writeSetUpDataToRealDb, writeSetUpDataFirestore, countryData, spreadsheetID, email, chosenAllotmentEmailTemplate, chosenReAllotmentEmailTemplate, automationPreference, setup } = useContext(SetupContext);
    const UserData = useContext(AuthContext);
    const [uploading, setUploading] = useState(false);
    const { addLog } = useContext(AuditContext);
    const hasEffectRun = useRef(false); 

    const [step, setStep] = useState(0);

    useEffect(() => {
        const timers = [
            setTimeout(() => setStep(1), 1500),
            setTimeout(() => setStep(2), 3500),
            setTimeout(() => setStep(3), 6000)
        ];

        return () => {
            timers.forEach(clearTimeout);
        };
    }, []);

    useEffect(() => {
        const finishSetup = async () => {
            setUploading(true);
            try {
                const user = UserData.user;
                const uid = user.uid;
                const displayName = user.name;
                const photo = user.photo;
                    
                const setupData = {
                    sheet: setup.sheet,
                    Committee: setup.committees
                };
                try {
                    const response = await axios.post(
                        `${import.meta.env.VITE_BACKEND_APIS}/api/sheets/create-pages`,
                        setupData,
                        {
                            headers: {
                                'Content-Type': 'application/json'
                            }
                        }
                    );
                    console.log(response.data)
                    //localStorage.setItem('sheetIds', JSON.stringify(response.data[0].data));

                } catch (error) {
                    console.error("Error calling the API:", error);
                }


                const matrixResponse = await axios.post(`${import.meta.env.VITE_BACKEND_APIS}/api/matrix/createMatrixSheets`, {
                    data: countryData,
                    name: displayName,
                  });

                  const matrixSheetUrl = matrixResponse.data.matrixSheetUrl
                  const allotmentSheetUrl = matrixResponse.data.allotmentSheetUrl

                await writeSetUpDataFirestore(uid, matrixSheetUrl, allotmentSheetUrl, chosenAllotmentEmailTemplate, chosenReAllotmentEmailTemplate, spreadsheetID, email, automationPreference);

                await writeSetUpDataToRealDb(uid, displayName, photo);

                toast.custom((t) => (
                    <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} bg-[black] w-[420px] px-4 py-2 border border-[green] rounded-md`}>
                        <ToastMessage title={'Success!'} message={`Setup completed successfully.`} error={false} />
                    </div>
                ));

                addLog("Setup Completed");

            } catch (error) {
                toast.custom((t) => (
                    <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} bg-[black] w-[420px] px-4 py-2 border border-allotrix-std rounded-md`}>
                        <ToastMessage title={'Oops!'} message={`Setup failed.`} error={true} />
                    </div>
                ));
            } finally {
                setUploading(false);
                navigate("/dashboard");
            }
        };

        if (!hasEffectRun.current) {
            finishSetup();
            hasEffectRun.current = true; 
        }
    }, []); 

    return (
        <>
            {
                uploading && (
                    <div className="fixed top-0 left-0 w-full h-full flex flex-col gap-8 items-center justify-center bg-[black] bg-opacity-75 z-50">
                        <div className="ease-linear rounded-full border-8 border-t-8 border-t-allotrix-std border-gray-200 h-12 w-12 animate-spin" />
                        <h2 className='text-4xl text-[white]'>
                            Finishing Setup...
                        </h2>
                        <aside className='flex flex-col gap-3 items-start mt-24'>
                            <div className='text-xl flex gap-4 items-center'>
                                <div className="loader-container">
                                    {step > 0 ? <FaCheck className='h-[24px] w-[24px] rounded-full text-sm bg-[#EF4036] text-[white] p-[5px]' /> : <div className="loader" />}
                                </div>
                                <p className='text-[white]'>
                                    Connecting to sheets...
                                </p>
                            </div>
                            <div className='text-xl flex gap-4 items-center'>
                                <div className="loader-container">
                                    {step > 1 ? <FaCheck className='h-[24px] w-[24px] rounded-full text-sm bg-[#EF4036] text-[white] p-[5px]' /> : <div className="loader" />}
                                </div>
                                <p className='text-[white]'>
                                    Organizing country matrix...
                                </p>
                            </div>
                            <div className='text-xl flex gap-4 items-center'>
                                <div className="loader-container">
                                    {step > 2 ? <FaCheck className='h-[24px] w-[24px] rounded-full text-sm bg-[#EF4036] text-[white] p-[5px]' /> : <div className="loader" />}
                                </div>
                                <p className='text-[white]'>
                                    Loading Dashboard...
                                </p>
                            </div>
                        </aside>
                    </div>
                )
            }
        </>
    );
};

export default FinishingPage;
