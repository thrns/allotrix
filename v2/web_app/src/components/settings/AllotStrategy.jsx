import { doc, updateDoc } from 'firebase/firestore';
import React, { useContext, useState } from 'react';
import { allotrixDb } from '../../utils/allotrixFirebase';
import { AuthContext } from '../../contexts/AuthContext';
import { toast } from 'react-hot-toast';
import { AuditContext } from '../../contexts/AuditContext';
import Popup from 'reactjs-popup';
import ToastMessage from '../ToastMessage';
import { AppContext } from '../../contexts/AppContext';
import BuyHigherPlan from '../BuyHigherPlan';

const AllotStrategy = () => {

    const { user, decryptLocalData, encryptLocalData } = useContext(AuthContext);
    const { addLog } = useContext(AuditContext);
    const { allotrixUser } = useContext(AppContext);

    const [strategy, setStrategy] = useState(null);
    const [showUpgradePopup, setShowUpgradePopup] = useState(false);

    const storedData = localStorage.getItem('allotrixUser');
    const decryptedData = decryptLocalData(storedData);

    const strategies = [
        'Put in waitlist',
        "Allot the closest country to delegate's preference",
        'Proceed with next committee preference',
    ];

    const updateStrategy = async () => {
        if (strategy) {
            try {
                if (allotrixUser.subscription === "Standard" && strategy === "Allot the closest country to delegate's preference") {
                    setShowUpgradePopup(true);
                } else {
                    const encryptedData = encryptLocalData({...decryptedData, automationPreference: strategy});
                    localStorage.setItem('allotrixUser', encryptedData);
                    await updateDoc(doc(allotrixDb, "user_data", user.uid), { automationPreference: strategy });
                    toast.custom((t) => (
                        <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} bg-[black] w-[420px] px-4 py-2 border border-[green] rounded-md`}>
                            <ToastMessage title={'Success!'} message={'Automation preference changed successfully'} error={false} />
                        </div>
                    ));
                    addLog(`Automation preference was changed to ${strategy}`);
                }
            } catch (error) {
                toast.custom((t) => (
                    <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} bg-[black] w-[420px] px-4 py-2 border border-allotrix-std rounded-md`}>
                        <ToastMessage title={'Oops!'} message={'Failed to change automation preference'} error={true} />
                    </div>
                ));
                console.error('Error updating document: ', error);
            }
        } else {
            toast.custom((t) => (
                <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} bg-[black] w-[420px] px-4 py-2 border border-allotrix-std rounded-md`}>
                    <ToastMessage title={'Oops!'} message={'No strategy has been selected.'} error={true} />
                </div>
            ));
