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
