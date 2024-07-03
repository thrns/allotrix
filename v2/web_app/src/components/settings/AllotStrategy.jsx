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
            console.log('No strategy selected');
        }
    };

    return (
        <div>
            <Popup contentStyle={{ background: 'transparent', border: 'none', display:'flex', justifyContent: 'center', alignItems: 'center'}} overlayStyle={{ background: 'rgba(0, 0, 0, .5)' }} trigger={
                <button className='bg-[#313236] border border-[#313236] hover:border-allotrix-std rounded-lg px-4 py-1 w-[100px] ml-10'>
                    Choose
                </button>
            } modal nested>
                {close => (
                    <div className='min-w-[700px] font-allotrix-font bg-[#232323] text-[white] rounded-lg hover:cursor-pointer border-[1px] flex flex-col items-center border-solid border-allotrix-std py-4 px-10'>
                        <h2 className='text-center font-bold text-2xl my-3'>
                            Select Allotment Strategy
                        </h2>
                        <aside className='flex flex-col w-[90%] gap-3 my-7'>
                            {strategies.map((item) => (
                                <article
                                    key={item}
                                    onClick={() => setStrategy(item)}
                                    className={`bg-[#313236] border w-[90%] border-[#313236] hover:border-allotrix-std rounded-lg mx-auto px-8 py-2 text-center ${
                                        strategy === item ? 'bg-allotrix-std' : ''
                                    }`}
                                >
                                    {item}
                                </article>
                            ))}
                        </aside>
                        <aside className='flex w-[90%] gap-4 items-center'>
                            <button onClick={() => close()} className='bg-allotrix-std w-[50%] rounded-lg px-8 py-2 my-5'>
                                Cancel
                            </button>
                            <button onClick={updateStrategy} className='bg-allotrix-std w-[50%] rounded-lg px-8 py-2 my-5'>
                                Submit
                            </button>
                        </aside>
                        <h4 className='p-2 border-2 border-allotrix-std rounded-lg border-l-[22px] my-9'>
                            <strong>Note: </strong>It may take some time for your profile to reflect changes
                        </h4>
                    </div>
                )}
            </Popup>

            {showUpgradePopup && (
                <Popup open={true} overlayStyle={{ background: 'rgba(0, 0, 0, .5)' }} modal nested>
                    {close => (
                        <BuyHigherPlan title={"Upgrade your plan to access AI features"} onNo={() => {
                            close();
                            setShowUpgradePopup(false);
                        }} />
                    )}
                </Popup>
            )}
        </div>
    );
};

export default AllotStrategy;
