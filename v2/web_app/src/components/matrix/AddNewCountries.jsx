import React, { useContext, useRef, useState } from 'react';
import { IoHelpCircle } from 'react-icons/io5';
import Popup from 'reactjs-popup';
import { MatrixContext } from '../../contexts/MatrixContext';
import Confirmation from '../Confirmation';

const AddNewCountries = ({ committeeName }) => {
    const { addCountries } = useContext(MatrixContext);

    const [mostPertinent, setMostPertinent] = useState('');
    const [moderatelyPertinent, setModeratelyPertinent] = useState('');
    const [leastPertinent, setLeastPertinent] = useState('');

    const closeRef = useRef(null);

    const handleAddCountries = () => {
        const mostPertinentArray = mostPertinent.split(',').map(country => country.trim()).filter(country => country !== '');
        const moderatelyPertinentArray = moderatelyPertinent.split(',').map(country => country.trim()).filter(country => country !== '');
        const leastPertinentArray = leastPertinent.split(',').map(country => country.trim()).filter(country => country !== '');

        addCountries(committeeName, mostPertinentArray, moderatelyPertinentArray, leastPertinentArray);
        closeRef.current.click();
        setLeastPertinent('');
        setModeratelyPertinent('');
        setMostPertinent('');
    };

    return (
        <Popup contentStyle={{ background: 'transparent', border: 'none', display:'flex', justifyContent: 'center', alignItems: 'center'}} overlayStyle={{background: 'rgba(0, 0, 0, .5)'}} trigger={<button className='bg-[#242529] rounded-md py-3 px-5 text-center text-xl md:w-[50%]'>
            Add New countries
        </button>} modal nested>
            {
                (close) => (
                    <article className='border-2 rounded-md font-allotrix-font m-4 bg-[#242529] border-allotrix-std md:min-w-[700px] p-5'>
                        <nav className='text-lg font-allotrix-font w-full px-4 py-2 rounded-md text-[white]'>
                            <h3 className='text-3xl text-center font-bold'>
                                Add New Countries
                            </h3>
                            <h4 className='text-center mt-5 text-2xl font-bold'>
                                {committeeName}
                            </h4>
                        </nav>
                        <div className='px-5 py-6 text-[#fff]'>
                            <label className="block mb-4 ">
                                <h3 className='flex gap-2 items-center mb-1 text-lg'>
                                    Most Pertinent
                                    <span className='text-xl self-center'>
                                        <IoHelpCircle />
                                    </span>
                                </h3>
                                <textarea
                                    className='resize-none text-[#000] block w-full border-none rounded-md p-2 outline-none'
                                    rows="1"
                                    value={mostPertinent}
                                    onChange={(e) => setMostPertinent(e.target.value)}
                                    placeholder='Countries separated by commas'
                                />
                            </label>
                            <label className="block mb-4">
                                <h3 className='flex gap-2 items-center mb-1 text-lg'>
                                    Moderately Pertinent
                                    <span className='text-xl self-center'>
                                        <IoHelpCircle />
                                    </span>
                                </h3>
                                <textarea
                                    className='resize-none text-[#000] block w-full border-none rounded-md p-2 outline-none'
                                    rows="1"
                                    value={moderatelyPertinent}
                                    onChange={(e) => setModeratelyPertinent(e.target.value)}
                                    placeholder='Countries separated by commas'
                                />
                            </label>
                            <label className="block mb-4">
                                <h3 className='flex gap-2 items-center mb-1 text-lg'>
                                    Least Pertinent
                                    <span className='text-xl self-center'>
                                        <IoHelpCircle />
                                    </span>
                                </h3>
                                <textarea
                                    className='resize-none text-[#000] block w-full border-none rounded-md p-2 outline-none'
                                    rows="1"
                                    value={leastPertinent}
                                    onChange={(e) => setLeastPertinent(e.target.value)}
                                    placeholder='Countries separated by commas'
                                />
                            </label>
                            <aside className='flex w-[90%] gap-4 items-center px-3 mx-auto'>
                                <button ref={closeRef} onClick={() => close()} className='bg-allotrix-std w-[50%] rounded-lg px-8 py-2 mt-5'>
                                    Cancel
                                </button>
                                <Popup contentStyle={{ background: 'transparent', border: 'none', display:'flex', justifyContent: 'center', alignItems: 'center'}} overlayStyle={{background: 'rgba(0, 0, 0, .2)'}} trigger={<button className='bg-allotrix-std w-[50%] rounded-lg px-8 py-2 mt-5'>
                                    Add
                                </button>} modal nested>
                                    <Confirmation title={"Are you sure about adding these countries?"} onYes={handleAddCountries} onNo={() => close()} />
                                </Popup>
                            </aside>
                        </div>
                    </article>
                )
            }
        </Popup>
    )
}

export default AddNewCountries;
