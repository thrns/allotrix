import React, { useContext, useEffect } from 'react';
import { IoPersonSharp } from "react-icons/io5";
import { FaLock } from "react-icons/fa6";
import AllotStrategy from '../components/settings/AllotStrategy';
import { AuthContext } from '../contexts/AuthContext';
import ResetData from '../components/settings/ResetData';
import ProfilePic from '../components/settings/ProfilePic';
import PasswordReset from '../components/settings/PasswordReset';
import EditName from '../components/settings/EditName';
import { AppContext } from '../contexts/AppContext';
import EmailSubject from '../components/settings/EmailSubject';
import CurrentEmailTemp from '../components/settings/CurrentEmailTemp';
import NewEmailTemp from '../components/settings/NewEmailTemp';
import AllotEmailID from '../components/settings/AllotEmailID';
import { EmailContext } from '../contexts/EmailContext';
import EditConstraints from '../components/settings/EditConstraints';
import { useNavigate } from 'react-router-dom';
import { CheckMatrix } from '../utils/CheckMatrix';
import { LoaderContext } from '../contexts/LoaderContext';
import Loader from '../components/Loader';
import Popup from 'reactjs-popup';
import BuyHigherPlan from '../components/BuyHigherPlan';

const Settings = () => {

    const { user } = useContext(AuthContext);
    const { allotrixUser } = useContext(AppContext);
    const { loading } = useContext(LoaderContext);
    const { automaticEmails, setAutomaticEmails } = useContext(EmailContext);

    const toggleEmailAutomation = () => {
        if(automaticEmails == false) {
            setAutomaticEmails(true);
            localStorage.setItem('automaticEmails', "true");
        } else {
            setAutomaticEmails(false);
            localStorage.setItem('automaticEmails', "false");   
        }
    }

    const navigate = useNavigate();

    useEffect(() => {
        const checkUserMatrix = async () => {
            if(user) {
                const res = await CheckMatrix(user);
                if (res === false) {
                    navigate("/setup");
                } 
            }
        }
        checkUserMatrix();
    }, []);

    return (
        <main className='bg-allotrix-setup font-allotrix-font min-h-[100vh] md:min-w-[667px] h-full w-full text-[white] overflow-y-scroll'>
            {
                loading && (<Loader />)
            }
            <section className="py-20 w-full md:px-8 px-3 flex flex-col gap-4">
                <div className='flex flex-col md:flex-row justify-center gap-7'>
                    <article className='bg-[#242529] md:w-[50%] justify-between border border-allotrix-std rounded-lg md:px-7 px-3 py-12 flex gap-2 items-center'>
                        <IoPersonSharp className='text-6xl' />
                        <aside>
                            <h4 className='text-2xl font-bold'>
                                {user.name}
                            </h4>
                            <h5>
                                {user.email}
                            </h5>
                        </aside>
                        <EditName />
                    </article>
                    <article className='bg-[#242529] md:w-[50%] justify-between border border-allotrix-std rounded-lg md:px-7 px-3 py-12 flex gap-2 items-center'>
                        <FaLock className='text-6xl' />
                        <aside>
                            <h4 className='text-2xl font-bold'>
                                Password
                            </h4>
                            <h5>
                                **************************
                            </h5>
                        </aside>
                        <PasswordReset />
                    </article>
                </div>
                <div className='w-full flex flex-col gap-3 mt-4'>
                    <h3 className='text-2xl mb-2'>
                        General Settings
                    </h3>
                    <article className='bg-[#242529] w-full border border-allotrix-std rounded-lg p-6 justify-between flex items-center'>
                        <h3 className='text-xl'>
                            Profile Picture
                        </h3>
                        <ProfilePic />
                    </article>
                    <article className='bg-[#242529] w-full border border-allotrix-std rounded-lg p-6 justify-between flex items-center'>
                        <h3 className='text-xl'>
                            Reset Data
                        </h3>
                        <ResetData />
                    </article>
                    <article className='bg-[#242529] w-full border border-allotrix-std rounded-lg p-6 justify-between flex items-center'>
                        <h3 className='text-xl'>
                            Live Matrix
                        </h3>
                        <a href={`https://matrix.allotrix.com/${user?.name}`} target='blank' className='bg-[#313236] text-center border border-[#313236] hover:border-allotrix-std rounded-lg px-4 py-1 w-[100px] ml-10'>
                            View
                        </a>
                    </article>
                </div>
                <div className='w-full flex flex-col gap-3 mt-4'>
                    <h3 className='text-2xl mb-2'>
                        Email Options
                    </h3>
                    <aside className='flex flex-col md:flex-row items-center gap-4'>
                        <article className='bg-[#242529] md:w-[50%] w-full border border-allotrix-std rounded-lg p-6 justify-between flex items-center'>
                            <h3 className='text-xl'>
                                Automatic Emails
                            </h3>
                            {
                                allotrixUser.subscription === "Standard" ? (
                                    <Popup contentStyle={{ background: 'transparent', border: 'none', display:'flex', justifyContent: 'center', alignItems: 'center'}} overlayStyle={{background: 'rgba(0, 0, 0, .5)'}} trigger={
                                        <button className={`rounded-xl border-none outline-none relative w-[50px] h-[25px] ${automaticEmails ? 'bg-allotrix-std' : 'bg-[#313236]'} transition-all duration-150 ease-out`}>
                                            <div className={`bg-[white] absolute ${automaticEmails ? 'right-0': 'left-0'} top-0 rounded-full h-[25px] w-[25px] transition-all duration-150 ease-out`} />
                                        </button>
