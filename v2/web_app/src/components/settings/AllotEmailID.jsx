import React, { useContext, useEffect, useRef, useState } from 'react';
import Popup from 'reactjs-popup';
import { AppContext } from '../../contexts/AppContext';
import { AuditContext } from '../../contexts/AuditContext';
import { toast } from 'react-hot-toast';
import { doc, updateDoc } from 'firebase/firestore';
import { allotrixDb } from '../../utils/allotrixFirebase';
import ToastMessage from '../ToastMessage';
import { AuthContext } from '../../contexts/AuthContext';

const AllotEmailID = () => {

    const { decryptLocalData, encryptLocalData } = useContext(AuthContext);
    const { allotrixUser } = useContext(AppContext);
    const { addLog } = useContext(AuditContext);

    const storedData = localStorage.getItem('allotrixUser');
    const decryptedData = decryptLocalData(storedData);
    const closeRef = useRef(null);

    const [emailID, setEmailID] = useState(allotrixUser?.allotmentEmail);
    const [error, setError] = useState(false);

    const updateAllotmentEmailID = async () => {
        try {
            if(emailID === "") {
                setError(true);
                return;
            } else {
                setError(false) ;
                const encryptedData = encryptLocalData({...decryptedData, allotmentEmail: emailID});
                localStorage.setItem('allotrixUser', encryptedData);
                await updateDoc(doc(allotrixDb, "user_data", allotrixUser?.uid), {
                    allotmentEmail: emailID
                });
            }
            closeRef.current.click();
            toast.custom((t) => (
                <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} bg-[black] w-[420px] px-4 py-2 border border-[green] rounded-md`}>
                    <ToastMessage title={'Success!'} message={'Allotment Email ID updated successfully'} error={false} />
                </div>
            ));
            addLog('Email subject was updated');
        } catch (error) {
            console.error("Error updating subject", error);
            toast.custom((t) => (
                <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} bg-[black] w-[420px] px-4 py-2 border border-allotrix-std rounded-md`}>
                    <ToastMessage title={'Oops!'} message={'Failed to update allotment email ID'} error={true} />
                </div>
            ));
        }
