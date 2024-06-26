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
