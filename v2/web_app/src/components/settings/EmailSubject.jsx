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
