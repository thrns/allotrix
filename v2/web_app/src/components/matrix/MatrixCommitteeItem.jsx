import React, { useContext } from 'react';
import Popup from 'reactjs-popup';
import { BiDotsVerticalRounded } from'react-icons/bi';
import { Link } from 'react-router-dom';
import { AuthContext } from '../../contexts/AuthContext';

const MatrixCommitteeItem = ({ name, size }) => {

    const { user } = useContext(AuthContext);

    return (
        <Link to={`/countrymatrix/${name}`} className="bg-[#232323] p-8 rounded-lg flex flex-col md:flex-row gap-3 justify-between items-center border border-allotrix-std">
            <div className="text-[#ffffff] text-lg font-bold text-center md:text-left" >{name}</div>
            <aside className='flex items-center'>
                <div className="text-[#6D6969] mt-1 align items-center text-lg">Committee Size: {size}</div>
                <Popup contentStyle={{ background: 'transparent', border: 'none', display:'flex', justifyContent: 'center', alignItems: 'center'}} trigger={<button className='text-[white] ml-4 hidden md:block'>
                    <BiDotsVerticalRounded className='text-2xl' />
                    </button>} on={['hover']}>
                        <aside className='rounded-md bg-[#232323] font-allotrix-font w-[100px] text-[#6D6969] border border-solid border-allotrix-std flex flex-col items-center p-2 gap-2'>
                            <a href={`https://matrix.allotrix.com/${user.name}/${name}`} target='blank' className='text-[white] outline-none rounded-md py-[5px]'>
                                View Live
                            </a>
                        </aside>
                </Popup>
            </aside>
            <a href={`https://matrix.allotrix.com/${user.name}/${name}`} target='blank' className='text-[white] md:hidden border border-allotrix-std px-2 outline-none rounded-md py-[5px]'>
                View Live
            </a>
        </Link>
    )
}

export default MatrixCommitteeItem;
