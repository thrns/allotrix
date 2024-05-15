import axios from 'axios';
import React, { useContext, useEffect, useRef, useState } from 'react';
import { toast } from 'react-hot-toast';
import Popup from 'reactjs-popup';
import { MatrixContext } from '../../contexts/MatrixContext';
import { AppContext } from '../../contexts/AppContext';
import { AuditContext } from '../../contexts/AuditContext';
import { WaitlistContext } from '../../contexts/WaitlistContext';
import { SheetContext } from '../../contexts/SheetContext';
import { EmailContext } from '../../contexts/EmailContext';
import { LoaderContext } from '../../contexts/LoaderContext';
import ToastMessage from '../ToastMessage';


const WaitDialogBox = ({ delegate, delegateIndex }) => {

    const { allotmentMatrix, deleteCountryAllotment, fetchAllotmentMatrix } = useContext(MatrixContext);
    const { allotrixUser } = useContext(AppContext);
    const { addLog } = useContext(AuditContext);
    const { fetchWaitlistedDelegates } = useContext(WaitlistContext);
    const { fetchSheetData } = useContext(SheetContext);
    const { sendAllotmentEmail } = useContext(EmailContext);
    const { setLoading } = useContext(LoaderContext);

    const storedData = JSON.parse(localStorage.getItem('sheetData'));
    const sheetIds = JSON.parse(localStorage.getItem("sheetIds"));

    const [allotment, setAllotment] = useState({ pertinency: "", committee: "", country: "" });
    const closeRef = useRef(null);
    const [isPopupOpen, setIsPopupOpen] = useState(false);

    const handleSelectChange = (event) => {
        const { name, value } = event.target;
        setAllotment(prevState => ({
            ...prevState,
            [name]: value
        }));
    }

    const handleAllotDelegate = async (emailStatus) => {
        try {
            setLoading(true);
            closeRef.current.click();
            await axios.post(`${import.meta.env.VITE_BACKEND_APIS}/api/sheets/delete-data`, {
                sheet: allotrixUser.spreadSheetLink,
                rowIndex: delegateIndex,
                comId: sheetIds["WAITLIST"]
            }, {
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            const comData = delegate[1] === "" ? 
                [delegate[0], delegate[2], delegate[4], delegate[6], allotment.committee, allotment.country, allotment.pertinency, `Alloted to ${allotment.country} in ${allotment.committee} manually`, emailStatus]:
                [delegate[0], delegate[1], delegate[2], delegate[3], delegate[4], delegate[5], delegate[6], allotment.committee, allotment.country, allotment.pertinency, `Alloted to ${allotment.country} in ${allotment.committee} manually`, emailStatus]

            const response = await axios.post(`${import.meta.env.VITE_BACKEND_APIS}/api/sheets/update-sheet`, {
                sheet: allotrixUser.spreadSheetLink,
                comName: allotment.committee,
                comIndex: storedData.committeeSizes[allotment.committee] + 1,
                comData: comData
            }, 
            {
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            await deleteCountryAllotment(allotment.committee, allotment.pertinency, allotment.country);
            await fetchWaitlistedDelegates();

            if(response) {
                setAllotment({ pertinency: "", committee: "", country: "" });
                await fetchAllotmentMatrix();
                await fetchSheetData();
                toast.custom((t) => (
                    <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} bg-[black] w-[420px] px-4 py-2 border border-[green] rounded-md`}>
                        <ToastMessage title={'Success!'} message={`${delegate[0]} was allotted to ${allotment.committee}`} error={false} />
                    </div>
                ));
                addLog(`${delegate[0]} was alloted to ${allotment.committee}`);
            }
        } catch (error) {
            console.error("Error alloting delegate", error);
            toast.custom((t) => (
                <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} bg-[black] w-[420px] px-4 py-2 border border-allotrix-std rounded-md`}>
                    <ToastMessage title={'Oops!'} message={`Allotment Failed.`} error={true} />
                </div>
            ));
        } finally {
            setLoading(false);
        }
    }

    const allotAndEmail = async () => {
        try {
            await handleAllotDelegate("Sent");

            const emailRecipient = delegate[1] !== "" ? `${delegate[0]} and ${delegate[1]}` : delegate[0];
            const emailCommittee = allotment.committee;
            const emailCountry = allotment.country;
            const emailIds = delegate[1] !== "" ? [delegate[2], delegate[3]] : delegate[2];
            const emailReason = `Alloted to ${allotment.country} in ${allotment.committee} manually from Waitlist`

            await sendAllotmentEmail(emailRecipient, emailCommittee, emailCountry, emailReason, emailIds, false);

            toast.custom((t) => (
                <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} bg-[black] w-[420px] px-4 py-2 border border-[green] rounded-md`}>
                    <ToastMessage title={'Success!'} message={`Email was sent successfully.`} error={false} />
                </div>
            ));
        } catch (error) {
            console.error("Error realloting delegate", error);
            toast.custom((t) => (
                <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} bg-[black] w-[420px] px-4 py-2 border border-allotrix-std rounded-md`}>
                    <ToastMessage title={'Oops!'} message={`Failed to send email.`} error={true} />
                </div>
            ));
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        if (isPopupOpen) {
            fetchSheetData();
            fetchAllotmentMatrix();
            setAllotment({ pertinency: "", committee: "", country: "" });
        }
    }, [isPopupOpen]);

    useEffect(() => {
        setAllotment(prevState => ({
            ...prevState,
            country: ""
        }));
    }, [allotment.pertinency, allotment.committee]);

    return (
        <Popup 
            overlayStyle={{background: 'rgba(0, 0, 0, .5)'}} 
            trigger={
                <button className='bg-allotrix-std py-1 w-full md:w-[35%] rounded-md border border-allotrix-std' onClick={() => setIsPopupOpen(true)}>
                    Make Allotment
                </button>
            } 
            modal 
            nested
            onClose={() => setIsPopupOpen(false)}
        >
            {
                (close) => (
                    <div className='md:min-w-[700px] font-allotrix-font bg-[#232323] text-[white] rounded-lg hover:cursor-pointer border-[1px] flex flex-col items-center border-solid border-allotrix-std py-4 px-10'>
                        <h2 className='text-center font-bold text-2xl my-3'>
                            Make Allotment
                        </h2>
                        <section className='my-7 w-full flex flex-col gap-3'>
                            <aside className='w-full flex items-center gap-2'>
                                <label className='flex flex-col gap-1 w-[65%]'>
                                    <p>Delegate Name</p>
                                    <input value={delegate[1] === "" ? delegate[0]: `${delegate[0]} and ${delegate[1]}`} disabled className='px-2 py-1 border-none outline-none rounded-md text-[black]' type="text" />
                                </label>
                                <label className='flex flex-col gap-1 w-[35%]'>
                                    <p>Original Pertinency</p>
                                    <input value={delegate[8]} disabled className='px-2 py-1 border-none outline-none rounded-md text-[black]' type="text" />
                                </label>
                            </aside>
                            <label className='flex flex-col gap-1 w-full'>
                                <p>Pertinency</p>
                                <select name="pertinency" value={allotment.pertinency} onChange={handleSelectChange} className='px-2 py-1 border-none outline-none rounded-md text-[black]'>
                                    <option value="" disabled>Select Pertinency</option>
                                    <option value="leastPertinent">leastPertinent</option>
                                    <option value="moderatelyPertinent">moderatelyPertinent</option>
                                    <option value="mostPertinent">mostPertinent</option>
                                </select>
                            </label>
                            <label className='flex flex-col gap-1 w-full'>
                                <p>Committee</p>
                                <select name="committee" value={allotment.committee} onChange={handleSelectChange} className='px-2 py-1 border-none outline-none rounded-md text-[black]'>
                                    <option value="" disabled>Select Committee</option>
                                    {
                                        allotmentMatrix.map((committee, index) => (
                                            <option key={index} value={committee.committeeName} className={`${delegate[1] === "" && committee.committeeName.toLowerCase().includes('double') && 'hidden'} ${delegate[1] !== "" && !committee.committeeName.toLowerCase().includes('double') && 'hidden'}`}>
                                                {committee.committeeName}
                                            </option>
                                        ))
                                    }
                                </select>
                            </label>
                            <label className='flex flex-col gap-1 w-full'>
                                <p>Country</p>
                                <select
                                    name="country"
                                    value={allotment.country}
                                    onChange={handleSelectChange}
                                    className='px-2 py-1 w-full border-none outline-none rounded-md text-[black]'
                                >
                                    <option value="" disabled>Select Country</option>
                                    {allotmentMatrix.flatMap((committee) => {
                                        if (committee.committeeName === allotment.committee) {
                                            if (allotment.pertinency === "leastPertinent" && committee.leastPertinent && committee.leastPertinent.length > 0) {
                                                return committee.leastPertinent.map((country, index) => (
                                                    <option key={index} value={country}>
                                                        {country}
                                                    </option>
                                                ));
                                            } else if (allotment.pertinency === "moderatelyPertinent" && committee.moderatelyPertinent && committee.moderatelyPertinent.length > 0) {
                                                return committee.moderatelyPertinent.map((country, index) => (
                                                    <option key={index} value={country}>
                                                        {country}
                                                    </option>
                                                ));
                                            } else if (allotment.pertinency === "mostPertinent" && committee.mostPertinent && committee.mostPertinent.length > 0) {
                                                return committee.mostPertinent.map((country, index) => (
                                                    <option key={index} value={country}>
                                                        {country}
                                                    </option>
                                                ));
                                            }
                                        }
                                        return [];
                                    })}
                                </select>
                            </label>
                            <aside className='flex gap-2 w-full items-center'>
                                <button onClick={() => handleAllotDelegate("")} className='bg-allotrix-std rounded-md px-6 py-2 mx-auto mt-6 w-[50%]'>
                                    Allot
                                </button>
                                <button onClick={allotAndEmail} className='bg-allotrix-std rounded-md px-6 py-2 mx-auto mt-6 w-[50%]'>
                                    Allot and Send Mail
                                </button>
                                <button ref={closeRef} onClick={() => close()} className='bg-allotrix-std hidden rounded-md px-6 py-2 mx-auto mt-6 w-[50%]'>
                                    Close
                                </button>
                            </aside>
                        </section>
                    </div>
                )
            }
        </Popup>
    )
}

export default WaitDialogBox;
