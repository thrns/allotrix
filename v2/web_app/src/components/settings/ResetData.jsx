import React, { useContext, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import Popup from 'reactjs-popup';
import { AuthContext } from '../../contexts/AuthContext';
import { ref, remove } from 'firebase/database';
import { allotrixDb, allotrixRealDb } from '../../utils/allotrixFirebase';
import { toast } from 'react-hot-toast';
import { AuditContext } from '../../contexts/AuditContext';
import { doc, updateDoc } from 'firebase/firestore';
import ToastMessage from '../ToastMessage';

const ResetData = () => {
    const navigate = useNavigate();

    const { user } = useContext(AuthContext);
    const { addLog } = useContext(AuditContext);

    const closeRef = useRef(null);

    const [confirm, setConfirm] = useState("");
    const [error, setError] = useState(false);

    const resetData = async () => {
        try {
            if(confirm === user.name) {
                setError(false);
                await remove(ref(allotrixRealDb, `matrixData/${user?.uid}`));
                await updateDoc(doc(allotrixDb, "user_data", user?.uid), {
                    spreadSheetLink: "",
                    matrixSpreadsheet: "",
                    allotmentMatrixSpreadsheet: "",
                    allotmentEmail: "",
                    automationPreference: "",
                    AllotmentEmailSubject: "",
                    reAllotmentEmailSubject: ""
                });
                closeRef.current.click();
                toast.custom((t) => (
                    <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} bg-[black] w-[420px] px-4 py-2 border border-[green] rounded-md`}>
                        <h3 className='font-bold font-allotrix-font-secondary text-allotrix-text text-lg'>
                            Success!
                        </h3>
                        <p className='font-allotrix-font-secondary text-[gray] text-sm mt-1'>
                            Data erased successfully
                        </p>
                        <ToastMessage title={'Success!'} message={'Data earsed successfully.'} error={false} />
                    </div>
                ));
                addLog('Setup data was erased');
                setTimeout(() => {
                    navigate("/"); 
                }, 1000);
            } else {
