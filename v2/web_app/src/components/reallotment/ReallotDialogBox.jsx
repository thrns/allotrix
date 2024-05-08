import React, { useContext, useEffect, useRef, useState } from 'react';
import { LuArrowUpFromDot } from "react-icons/lu";
import { MatrixContext } from '../../contexts/MatrixContext';
import axios from 'axios';
import { AppContext } from '../../contexts/AppContext';
import { AuditContext } from '../../contexts/AuditContext';
import { toast } from 'react-hot-toast';
import { SheetContext } from '../../contexts/SheetContext';
import Popup from 'reactjs-popup';
import { IoReload } from 'react-icons/io5';
import { ReallotContext } from '../../contexts/ReallotContext';
import { EmailContext } from '../../contexts/EmailContext';
import { LoaderContext } from '../../contexts/LoaderContext';
import ToastMessage from '../ToastMessage';

const ReallotDialogBox = ({ delegate, committeeName, delegateIndex }) => {
    const { allotmentMatrix = {}, deleteCountryAllotment, addCountryAllotment, fetchAllotmentMatrix } = useContext(MatrixContext);
    const { fetchDelegatesForReallotment } = useContext(ReallotContext);
    const { allotrixUser } = useContext(AppContext);
    const { addLog } = useContext(AuditContext);
    const { fetchSheetData } = useContext(SheetContext);
    const { sendAllotmentEmail } = useContext(EmailContext);
    const { setLoading } = useContext(LoaderContext);

    const storedData = JSON.parse(localStorage.getItem('sheetData'));
    const sheetIds = JSON.parse(localStorage.getItem("sheetIds"));

    const [reallotment, setReallotment] = useState({ pertinency: "", committee: "", country: "" });
    const closeRef = useRef(null);

    const handleSelectChange = (event) => {
        const { name, value } = event.target;
        setReallotment(prevState => ({
            ...prevState,
            [name]: value
        }));
    }

    const handleReallotDelegate = async (emailStatus) => {
        try {
            setLoading(true);
            closeRef.current.click();

            const doubleDelegation = committeeName?.toLowerCase().includes("double");

            console.log("delete row:", allotrixUser.spreadSheetLink, sheetIds[committeeName], delegateIndex);

            await axios.post(`${import.meta.env.VITE_BACKEND_APIS}/api/sheets/delete-data`, {
                sheet: allotrixUser.spreadSheetLink,
                comId: sheetIds[committeeName],
                rowIndex: delegateIndex
            });

            await addCountryAllotment(committeeName, doubleDelegation ? delegate[9] : delegate[6], doubleDelegation ? delegate[8] : delegate[5]);

            const comData = doubleDelegation
                ? [delegate[0], delegate[1], delegate[2], delegate[3], delegate[4], delegate[5], delegate[6], reallotment.committee, reallotment.country, reallotment.pertinency, `Realloted to ${reallotment.country} in ${reallotment.committee} manually`, emailStatus]
                : [delegate[0], delegate[1], delegate[2], delegate[3], reallotment.committee, reallotment.country, reallotment.pertinency, `Realloted to ${reallotment.country} in ${reallotment.committee} manually`, emailStatus];

            const response = await axios.post(`${import.meta.env.VITE_BACKEND_APIS}/api/sheets/update-sheet`, {
                sheet: allotrixUser.spreadSheetLink,
                comName: reallotment.committee,
                comIndex: reallotment.committee === committeeName ? storedData.committeeSizes[reallotment.committee] : storedData.committeeSizes[reallotment.committee] + 1,
                comData: comData
            }, {
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            await deleteCountryAllotment(reallotment.committee, reallotment.pertinency, reallotment.country);
            await fetchDelegatesForReallotment(committeeName);

            if (response) {
                setReallotment({ pertinency: "", committee: "", country: "" });
                await fetchAllotmentMatrix();
                await fetchSheetData();

                toast.custom(t => (
                    <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} bg-[black] w-[420px] px-4 py-2 border border-[green] rounded-md`}>
                        <ToastMessage title={'Success!'} message={`${delegate[0]} was reallotted to ${reallotment.committee}`} error={false} />
                    </div>
                ));

                addLog(`${delegate[0]} was reallotted to ${reallotment.committee}`);
            }
        } catch (error) {
            console.error("Error reallotting delegate", error);
            toast.custom(t => (
                <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} bg-[black] w-[420px] px-4 py-2 border border-allotrix-std rounded-md`}>
                    <ToastMessage title={'Oops!'} message={`Reallotment Failed`} error={true} />
                </div>
            ));
        } finally {
            setLoading(false);
        }
    }

    const reallotAndEmail = async () => {
        try {
            await handleReallotDelegate("Sent");

            const doubleDelegation = committeeName?.toLowerCase().includes("double");

            const emailRecipient = doubleDelegation ? `${delegate[0]} and ${delegate[1]}` : delegate[0];
            const emailCommittee = reallotment.committee;
            const emailCountry = reallotment.country;
            const emailIds = doubleDelegation ? [delegate[2], delegate[3]] : delegate[1];
            const emailReason = `Realloted to ${reallotment.country} in ${reallotment.committee} manually`;

            await sendAllotmentEmail(emailRecipient, emailCommittee, emailCountry, emailReason, emailIds, true);

            toast.custom(t => (
                <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} bg-[black] w-[420px] px-4 py-2 border border-[green] rounded-md`}>
                    <ToastMessage title={'Success!'} message={`Email was sent successfully`} error={false} />
                </div>
            ));
        } catch (error) {
            console.error("Error reallotting delegate", error);
            toast.custom(t => (
                <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} bg-[black] w-[420px] px-4 py-2 border border-allotrix-std rounded-md`}>
                    <ToastMessage title={'Oops!'} message={`Failed to send email`} error={true} />
                </div>
            ));
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        setReallotment(prevState => ({
            ...prevState,
            country: ""
        }));
    }, [reallotment.pertinency, reallotment.committee]);

    return (
        <>
            <Popup contentStyle={{ background: 'transparent', border: 'none', display: 'flex', justifyContent: 'center', alignItems: 'center' }} overlayStyle={{ background: 'rgba(0, 0, 0, .5)' }} trigger={<button className="text-[#ffffff] text-lg font-bold md:w-[5%] text-center bg-allotrix-std rounded-md p-2 flex gap-2 items-center justify-center">
                <IoReload className='font-extrabold text-xl' />
            </button>} modal nested>
                {
                    (close) => (
                        <div className='md:min-w-[600px] font-allotrix-font bg-[#232323] text-[white] rounded-lg hover:cursor-pointer lg:w-[500px] border-[1px] flex flex-col items-center border-solid border-allotrix-std py-4 px-10'>
                            <h2 className='text-center font-bold text-2xl text-allotrix-std'>
                                Re-allotment
                            </h2>
                            <aside className='flex flex-col my-5 gap-6 items-center'>
                                <article className='flex flex-col md:flex-row gap-2 items-center md:gap-5 justify-center'>
                                    <label className='flex flex-col gap-2'>
                                        <p>Existing Pertinency</p>
                                        <input value={committeeName?.toLowerCase().includes('double') ? delegate[9] : delegate[6]} disabled className='px-2 py-1 border-none outline-none rounded-md text-[black]' type="text" />
                                    </label>
                                    <LuArrowUpFromDot className='md:rotate-[90deg] rotate-[180deg] text-2xl' />
                                    <label className='flex flex-col gap-2'>
                                        <p>New Pertinency</p>
                                        <select name="pertinency" value={reallotment.pertinency} onChange={handleSelectChange} className='px-2 py-1 w-[220px] border-none outline-none rounded-md text-[black]'>
                                            <option value="" disabled>Select Pertinency</option>
                                            <option value="leastPertinent">leastPertinent</option>
                                            <option value="moderatelyPertinent">moderatelyPertinent</option>
                                            <option value="mostPertinent">mostPertinent</option>
                                        </select>
                                    </label>
                                </article>
                                <article className='flex flex-col md:flex-row gap-2 items-center md:gap-5 justify-center'>
                                    <label className='flex flex-col gap-2'>
                                        <p>Existing Committee</p>
                                        <input value={committeeName?.toLowerCase().includes('double') ? delegate[7] : delegate[4]} disabled className='px-2 py-1 border-none outline-none rounded-md text-[black]' type="text" />
                                    </label>
                                    <LuArrowUpFromDot className='md:rotate-[90deg] rotate-[180deg] text-2xl' />
                                    <label className='flex flex-col gap-2'>
                                        <p>New Committee</p>
                                        <select name="committee" value={reallotment.committee} onChange={handleSelectChange} className='px-2 py-1 w-[220px] border-none outline-none rounded-md text-[black]'>
                                            <option value="" disabled>Select Committee</option>
                                            {
                                                Object.entries(allotmentMatrix || {}).map(([committeeKey, committeeValue], index) => (
                                                    <option key={index} value={committeeValue?.committeeName} className={`${committeeName?.toLowerCase().includes('double') && !committeeValue?.committeeName?.toLowerCase().includes('double') && 'hidden'} ${!committeeName?.toLowerCase().includes('double') && committeeValue?.committeeName?.toLowerCase().includes('double') && 'hidden'}`}>
                                                        {committeeValue?.committeeName}
                                                    </option>
                                                ))
                                            }
                                        </select>
                                    </label>
                                </article>
                                <article className='flex flex-col md:flex-row gap-2 items-center md:gap-5 justify-center'>
                                    <label className='flex flex-col gap-2'>
                                        <p>Existing Country</p>
                                        <input value={committeeName?.toLowerCase().includes('double') ? delegate[8] : delegate[5]} disabled className='px-2 py-1 border-none outline-none rounded-md text-[black]' type="text" />
                                    </label>
                                    <LuArrowUpFromDot className='md:rotate-[90deg] rotate-[180deg] text-2xl' />
                                    <label className='flex flex-col gap-2'>
                                        <p>New Country</p>
                                        <select
                                            name="country"
                                            value={reallotment.country}
                                            onChange={handleSelectChange}
                                            className='px-2 py-1 w-[220px] border-none outline-none rounded-md text-[black]'
                                        >
                                            <option value="" disabled>Select Country</option>
                                            {
                                                Object.entries(allotmentMatrix).flatMap(([committeeKey, committeeValue]) => {
                                                    if (committeeValue.committeeName === reallotment.committee) {
                                                        if (reallotment.pertinency === "leastPertinent" && committeeValue.leastPertinent?.length > 0) {
                                                            return committeeValue.leastPertinent.map((country, index) => (
                                                                <option key={index} value={country}>
                                                                    {country}
                                                                </option>
                                                            ));
                                                        } else if (reallotment.pertinency === "moderatelyPertinent" && committeeValue.moderatelyPertinent?.length > 0) {
                                                            return committeeValue.moderatelyPertinent.map((country, index) => (
                                                                <option key={index} value={country}>
                                                                    {country}
                                                                </option>
                                                            ));
                                                        } else if (reallotment.pertinency === "mostPertinent" && committeeValue.mostPertinent?.length > 0) {
                                                            return committeeValue.mostPertinent.map((country, index) => (
                                                                <option key={index} value={country}>
                                                                    {country}
                                                                </option>
                                                            ));
                                                        }
                                                    }
                                                    return [];
                                                })
                                            }
                                        </select>
                                    </label>
                                </article>
                            </aside>
                            <aside className='flex flex-col md:flex-row gap-2 w-full items-center'>
                                <button onClick={() => handleReallotDelegate("")} className='bg-allotrix-std rounded-md px-6 py-2 mx-auto mt-6 md:w-[50%] w-full'>
                                    Reallot
                                </button>
                                <button onClick={reallotAndEmail} className='bg-allotrix-std rounded-md px-6 py-2 mx-auto mt-6 md:w-[50%] w-full'>
                                    Reallot and Send Mail
                                </button>
                                <button ref={closeRef} onClick={() => close()} className='bg-allotrix-std hidden rounded-md px-6 py-2 mx-auto mt-6 w-[50%]'>
                                    Close
                                </button>
                            </aside>
                        </div>
                    )
                }
            </Popup>
        </>
    );
}

export default ReallotDialogBox;
