import React, { useContext, useEffect, useRef, useState } from 'react';
import Popup from 'reactjs-popup';
import { AuthContext } from '../../contexts/AuthContext';
import { doc, updateDoc } from 'firebase/firestore';
import { webDb } from '../../utils/webFirebase';
import { allotrixDb, allotrixRealDb } from '../../utils/allotrixFirebase';
import { toast } from 'react-hot-toast';
import { AuditContext } from '../../contexts/AuditContext';
import { ref, update } from 'firebase/database';
import ToastMessage from '../ToastMessage';

const EditName = () => {

    const { user, encryptLocalData, decryptLocalData } = useContext(AuthContext);
    const { addLog } = useContext(AuditContext);

    const storedUserData = localStorage.getItem('user');
    const decryptedUserData = decryptLocalData(storedUserData);
    const storedAllotrixUserData = localStorage.getItem('allotrixUser');
    const decryptedAllotrixUserData = decryptLocalData(storedAllotrixUserData);
    const closeRef = useRef(null);

    const [name, setName] = useState(user?.name);
    const [error, setError] = useState(false);

    const updateName = async () => {
        try {
            if(name === "") {
                setError(true);
                return;
            } else {
                setError(false) ;
                const encryptedUserData = encryptLocalData({...decryptedUserData, name: name});
                localStorage.setItem('user', encryptedUserData);
                const encryptedAllotrixUserData = encryptLocalData({...decryptedAllotrixUserData, name: name});
                localStorage.setItem('allotrixUser', encryptedAllotrixUserData);
                await updateDoc(doc(webDb, "user_data", user?.uid), {
                    name: name
                });
                await updateDoc(doc(allotrixDb, "user_data", user?.uid), {
                    name: name
                });
                await update(ref(allotrixRealDb, `matrixData/${user.uid}/displayName`), {
                    displayName: name
                });
            }
            closeRef.current.click();
            toast.custom((t) => (
                <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} bg-[black] w-[420px] px-4 py-2 border border-[green] rounded-md`}>
                    <ToastMessage title={'Success!'} message={'Name updated successfully.'} error={false} />
                </div>
            ));
            addLog('User name was updated');
        } catch (error) {
            console.error("Error updating name", error);
            toast.custom((t) => (
