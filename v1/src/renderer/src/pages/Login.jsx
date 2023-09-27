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
