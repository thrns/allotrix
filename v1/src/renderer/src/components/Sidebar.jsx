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
                }
            </Link>
            <div className={`flex flex-col gap-3 my-8`} onMouseEnter={() => setOpenSidebar(true)} onMouseLeave={() => setOpenSidebar(false)}>
                <Link to={'/dashboard'} className={`${openSidebar ? 'text-2xl' : 'text-3xl'} rounded-lg bg-[#313236] p-2 flex gap-2 items-center hover:bg-[#AA362F]`}>
                    <MdDashboard />
                    <h5 className={`text-lg ${openSidebar ? 'block' : 'hidden'} transition-all duration-300 ease-in-out whitespace-nowrap`}>
                        Dashboard
                    </h5>
                </Link>
                <hr className={`border border-[white] my-2 self-center ${openSidebar ? 'w-[93%]' : 'w-full'}`} />
                <Link to={'/countrymatrix'} className={`${openSidebar ? 'text-2xl' : 'text-3xl'} rounded-lg bg-[#313236] p-2 flex gap-2 items-center hover:bg-[#AA362F]`}>
                    <FaTableCells />
                    <h5 className={`text-lg ${openSidebar ? 'block' : 'hidden'} transition-all duration-300 ease-in-out whitespace-nowrap`}>
                        Country Matrix
                    </h5>
                </Link>
                <Link to={'/committee'} className={`${openSidebar ? 'text-2xl' : 'text-3xl'} rounded-lg bg-[#313236] p-2 flex gap-2 items-center hover:bg-[#AA362F]`}>
                    <SiWorldhealthorganization />
                    <h5 className={`text-lg ${openSidebar ? 'block' : 'hidden'} transition-all duration-300 ease-in-out whitespace-nowrap`}>
                        Committees
                    </h5>
                </Link>
                <Link to={'/reallotment'} className={`${openSidebar ? 'text-2xl' : 'text-3xl'} rounded-lg bg-[#313236] p-2 flex gap-2 items-center hover:bg-[#AA362F]`}>
                    <FaArrowRotateRight />
                    <h5 className={`text-lg ${openSidebar ? 'block' : 'hidden'} transition-all duration-300 ease-in-out whitespace-nowrap`}>
                        Reallotment
                    </h5>
                </Link>
                <hr className={`border border-[white] self-center my-2 ${openSidebar ? 'w-[93%]' : 'w-full'}`} />
                <Link to={'/dashboard'} className={`${openSidebar ? 'text-2xl' : 'text-3xl'} rounded-lg bg-[#313236] p-2 flex gap-2 items-center hover:bg-[#AA362F]`}>
                    <FaGear />
                    <h5 className={`text-lg ${openSidebar ? 'block' : 'hidden'} transition-all duration-300 ease-in-out whitespace-nowrap`}>
                        Settings
                    </h5>
                </Link>
            </div>
        </nav>
    )
}

export default Sidebar;
