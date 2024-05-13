import React, { useState } from 'react';
import { FaChevronDown } from 'react-icons/fa6';
import { RiShareBoxLine } from 'react-icons/ri';
import WaitDialogBox from './WaitDialogBox';

const WaitDelegate = ({ delegate, delegateIndex, searchTerm }) => {

    const [openAccord, setOpenAccord] = useState(false);

    const isMatch = (delegate[0].toLowerCase().includes(searchTerm.toLowerCase()) ||
                     delegate[1].toLowerCase().includes(searchTerm.toLowerCase()) ||
                     delegate[2].toLowerCase().includes(searchTerm.toLowerCase()) ||
                     delegate[3].toLowerCase().includes(searchTerm.toLowerCase()));

    return (
        <article onClick={() => setOpenAccord(!openAccord)} className={`bg-[#232323] cursor-pointer ${openAccord ? 'md:h-[220px] h-auto' : 'h-[80px] overflow-hidden'} px-8 py-6 rounded-lg border border-allotrix-std transition-all duration-150 ease-out ${isMatch ? '' : 'hidden'}`}>
            <div className='w-full flex justify-between items-center'>
                <h2 className='text-xl'>
                    {delegate[1] === "" ? delegate[0] : `${delegate[0]} and ${delegate[1]}`}
                </h2>
                <button>
                    <FaChevronDown className={`text-xl ${openAccord && 'rotate-180'} transition-all duration-150 ease-out`} />
                </button>
            </div>
            <div className='mt-10 flex flex-col md:flex-row gap-1 items-start md:gap-4'>
                <h4 className='font-bold text-lg'>
                    Reason:
                </h4>
                <p className='text-md text-justify h-[52px] overflow-hidden whitespace-normal text-ellipsis line-clamp-2'>
                    {delegate[9]}
                </p>
            </div>
            <div className='w-full flex flex-col md:flex-row items-center gap-2 md:mb-7 mt-4'>
                <a href={delegate[1] === "" ? `mailto:${delegate[2]}` : `mailto:${delegate[2]},${delegate[3]}`} target='blank' className='rounded-md md:w-[65%] w-full flex items-center justify-between py-1 px-5 border border-allotrix-std bg-allotrix-setup'>
                    <p>
                        {delegate[1] === "" ? delegate[2] : `${delegate[2]} and ${delegate[3]}`}
                    </p>
                    <RiShareBoxLine />
                </a>
                <WaitDialogBox delegate={delegate} delegateIndex={delegateIndex} />
            </div>
        </article>
    )
}

export default WaitDelegate;
