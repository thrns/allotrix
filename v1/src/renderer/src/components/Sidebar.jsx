import React from 'react';
import ALogo from '../assets/a-logo.svg';
import Allotrix from '../assets/allotrix-logo.png'
import { MdDashboard } from "react-icons/md";
import { FaTableCells } from "react-icons/fa6";
import { SiWorldhealthorganization } from "react-icons/si";
import { FaArrowRotateRight } from "react-icons/fa6";
import { FaGear } from "react-icons/fa6";
import { Link } from 'react-router-dom';

const Sidebar = ({ openSidebar, setOpenSidebar }) => {
    return (
        <nav className={`h-full bg-[#242529] text-[white] ${openSidebar ? 'w-[240px]' : 'w-[70px]'} px-3 z-20 flex flex-col font-allotrix-font-secondary transition-all duration-300 ease-in-out`}>
            <Link to={'/dashboard'} onMouseEnter={() => setOpenSidebar(true)} onMouseLeave={() => setOpenSidebar(false)}>
                {
                    openSidebar ? (
                        <img draggable={false} className='h-[50px] pt-3 px-3' src={Allotrix} alt="logo" />
                    ) : (
                        <img draggable={false} className='rounded-lg pt-2 h-[50px] w-[50px]' src={ALogo} alt="logo" />
                    )
