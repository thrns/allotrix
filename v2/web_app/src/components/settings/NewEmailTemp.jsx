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
