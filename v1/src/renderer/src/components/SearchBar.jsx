import React from 'react';
import { FaSearch } from 'react-icons/fa';
import { IoIosClose } from 'react-icons/io';

const SearchBar = ({ searchTerm, setSearchTerm }) => {

    return (
        <aside className='bg-[#242529] rounded-md w-full py-2 px-3 flex gap-3 items-center text-[white]'>
            <FaSearch className='text-3xl mx-2' />
            <input 
                placeholder='Search' 
                className='bg-[#313236] w-full rounded-md px-4 py-2 text-allotrix-text placeholder-[#242529] border-none outline-none text-lg'
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)} 
            />
            <button onClick={() => setSearchTerm('')} className='bg-allotrix-std rounded-full mx-2'>
                <IoIosClose className='text-[#242529] text-3xl' />
            </button>
        </aside>
    )
}

export default SearchBar;
