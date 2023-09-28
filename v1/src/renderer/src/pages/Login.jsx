import React, { useContext, useEffect, useState } from 'react';
import { MdOutlineArrowOutward } from "react-icons/md";
// import Google from '../assets/google.png';
import { AuthContext } from '../contexts/AuthContext';
import { motion } from 'framer-motion';
import { ANIMATIONS } from '../utils/constants';
import { LoaderContext } from '../contexts/LoaderContext';
import Loader from '../components/Loader';
import { IoIosEye } from "react-icons/io";
import { FaEyeSlash } from "react-icons/fa";


const Login = () => {
    const { handleLogin, newUser, setNewUser, handlePasswordReset } = useContext(AuthContext);
    const { loading } = useContext(LoaderContext);

    const [showPassword, setShowPassword] = useState(false);

    return (
        <main className='bg-[#000] md:h-[100vh] flex flex-col md:flex-row items-center md:justify-around px-52 w-full text-allotrix-text relative overflow-hidden'>
            {
                loading && <Loader />
            }
            <motion.section {...ANIMATIONS.left} className='flex flex-col items-center text-center md:items-start md:text-left'>
                <article className='flex flex-col gap-6 font-allotrix-font-secondary md:w-[475px] w-full px-4'>
                    <h2 className='text-3xl md:text-5xl font-bold'>
                        Ready to <span className='text-allotrix-std'>Scale</span> your MUN?
                    </h2>
                    <p className='md:w-[330px] px-4 md:px-[unset]'>
                        Allotrix simplifies your allotments, emails, re-allotments, and more! A click of a button is all it takes
                    </p>
                    <a href='https://youtu.be/6Cc5fL5oJm4?si=tRdxsO9AR4MiFrhx' target='blank' className='flex gap-2 w-[190px] items-center font-bold text-[white] justify-center bg-allotrix-std rounded-md py-2 px-4 mx-auto md:mx-[unset]'>
                        Visualize Allotrix 
                        <p className='font-extrabold'>
                            <MdOutlineArrowOutward />
                        </p>
                    </a>
                </article>
            </motion.section>
            <motion.section {...ANIMATIONS.right} className='flex flex-col items-center text-center md:items-start md:text-left'>
                <div className='w-full flex flex-col gap-6'>
