import React, { useContext, useRef } from 'react';
import Popup from 'reactjs-popup';
import Confirmation from '../Confirmation';
import { sendPasswordResetEmail } from 'firebase/auth';
import { toast } from 'react-hot-toast';
import { AuthContext } from '../../contexts/AuthContext';
import { webAuth } from '../../utils/webFirebase';
import ToastMessage from '../ToastMessage';

const PasswordReset = () => {

    const { user } = useContext(AuthContext);

    const passwordReset = async () => {
        try {
            await sendPasswordResetEmail(webAuth, user?.email);
            toast.custom((t) => (
                <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} bg-[black] w-[420px] px-4 py-2 border border-[green] rounded-md`}>
                    <h3 className='font-bold font-allotrix-font-secondary text-allotrix-text text-lg'>
                        Success!
                    </h3>
                    <p className='font-allotrix-font-secondary text-[gray] text-sm mt-1'>
                        Password reset mail has been sent to your email ID.
                    </p>
                    <ToastMessage title={'Success!'} message={'Password reset mail has been sent to your email ID.'} error={false} />
                </div>
            ));
        } catch (error) {
            console.error(error);
            toast.custom((t) => (
                <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} bg-[black] w-[420px] px-4 py-2 border border-allotrix-std rounded-md`}>
                    <ToastMessage title={'Oops!'} message={'Password Reset failed.'} error={true} />
                </div>
            ));
        }
    }

    return (
        <Popup contentStyle={{ background: 'transparent', border: 'none', display:'flex', justifyContent: 'center', alignItems: 'center'}} overlayStyle={{ background: 'rgba(0, 0, 0, .5)' }} trigger={<button className='bg-[#313236] border border-allotrix-std rounded-lg px-3 py-1 ml-10'>
            Change
        </button>} modal nested>
            {
                close => (
                    <Confirmation title={"Are you sure about resetting your password"} onYes={passwordReset} onNo={() => close()} />
                )
            }
        </Popup>
    )
}

export default PasswordReset;
