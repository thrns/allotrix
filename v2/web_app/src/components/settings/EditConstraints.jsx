import { get, ref, update } from 'firebase/database';
import React, { useContext, useEffect, useRef, useState } from 'react';
import Popup from 'reactjs-popup';
import { allotrixRealDb } from '../../utils/allotrixFirebase';
import { AuthContext } from '../../contexts/AuthContext';
import { toast } from 'react-hot-toast';
import { AuditContext } from '../../contexts/AuditContext';
import ToastMessage from '../ToastMessage';

const EditConstraints = () => {

    const { user } = useContext(AuthContext);
    const { addLog } = useContext(AuditContext);

    const [pertinency, setPertinency] = useState({
        mostPertinent: '',
        moderatelyPertinent: '',
        leastPertinent: ''
    });

    const closeRef = useRef(null);

    const handleInputChange = (event) => {
        setPertinency({
            ...pertinency,
            [event.target.name]: event.target.value
        });
    }

    const updateConstraints = async () => {
        const nodeRef = ref(allotrixRealDb, `matrixData/${user.uid}/constraints`);
        try {
            await update(nodeRef, {
                mostPertinent: pertinency.mostPertinent,
                moderatelyPertinent: pertinency.moderatelyPertinent,
                leastPertinent: pertinency.leastPertinent
            });
            closeRef.current.click();
            toast.custom((t) => (
                <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} bg-[black] w-[420px] px-4 py-2 border border-[green] rounded-md`}>
                    <ToastMessage title={'Success!'} message={'Updated pertinency constraints successfully'} error={false} />
                </div>
            ));
            addLog(`Updated pertinency constraints`);
        } catch (error) {
            console.error('Error updating constraints:', error);
            toast.custom((t) => (
                <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} bg-[black] w-[420px] px-4 py-2 border border-allotrix-std rounded-md`}>
                    <ToastMessage title={'Oops!'} message={'Failed to update constraints'} error={true} />
                </div>
            ));
        }
    }

    useEffect(() => {
        const fetchConstraints = async () => {
            const nodeRef = ref(allotrixRealDb, `matrixData/${user.uid}/constraints`);
            try {
                const snapshot = await get(nodeRef);
                if(snapshot.exists()) {
                    const data = snapshot.val();
                    setPertinency({
                        mostPertinent: data.mostPertinent,
                        moderatelyPertinent: data.moderatelyPertinent,
                        leastPertinent: data.leastPertinent
                    });
                }
            } catch (error) {
