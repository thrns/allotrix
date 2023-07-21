import React from 'react';
import Popup from 'reactjs-popup';
import { BiDotsVerticalRounded } from'react-icons/bi';
import { Link } from 'react-router-dom';

const MatrixCommitteeItem = ({ name, size }) => {
    return (
        <Link to={`/countrymatrix/${name}`} className="bg-[#232323] p-8 rounded-lg h-96% w-96% flex justify-between items-center border border-allotrix-std">
            <div className="text-[#ffffff] text-lg font-bold" >{name}</div>
            <aside className='flex items-center'>
                <div className="text-[#6D6969] mt-1 align items-center text-lg">Committee Size: {size}</div>
                <Popup trigger={<button className='text-[white] ml-4'>
                    <BiDotsVerticalRounded className='text-2xl' />
                    </button>}>
                        <aside className='rounded-md bg-[#232323] font-allotrix-font w-[100px] text-[#6D6969] border border-solid border-allotrix-std flex flex-col items-center p-2 gap-2'>
                            <a href='https://matrix.allotrix.com' target='blank' className='text-[white] rounded-md py-[5px]'>
                                View Live
                            </a>
                        </aside>
                </Popup>
            </aside>
        </Link>
    )
}

export default MatrixCommitteeItem;
