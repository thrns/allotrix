import {React, useContext, useEffect, useState} from 'react';
import { IoHelpCircle } from 'react-icons/io5';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import { SetupContext } from '../../contexts/SetupContext';

const Constraints = () => {

    const { prevStep, nextStep, mostPert, setMostPert, modPert, setModPert, leastPert, setLeastPert} = useContext(SetupContext);

    const [errors, setErrors] = useState({pertError: ""})
  

   const handleNext = () => {
    if (!mostPert || !modPert || !leastPert){ 
        setErrors({...errors, pertError : "Can't leave pertinency fields empty"})
    }
    else{
        nextStep();
    }

   }
    
   

    const handleChangeMostP= (e)=>{
        const value = e.target.value;
        setMostPert(value)

    }

    const handleChangeModP = (e) =>{
        const value = e.target.value;
        setModPert(value)
    }

    const handleChangeLeastP = (e) =>{
        const value = e.target.value;
        setLeastPert(value)
    }

  return (
    <main>
            <section className='border-2 border-allotrix-std rounded-md font-allotrix-font'>
            <nav className='text-lg font-allotrix-font px-4 py-2 rounded-md border-b-2 border-allotrix-std bg-[#242529] text-[white]'>
                    <h3 className='flex items-center gap-1'>
                    Set Constraints
                        <span className='text-2xl'>
                            <IoHelpCircle />
                        </span>
                    </h3>
                </nav>
            <div className='px-5 py-6'>
                <article className='flex items-center gap-6 mt-7 w-full'>
                    <h3 className='w-full text-xl text-[white]'>
                        Most Pertinent
                    </h3>
                    <h4 className='w-full text-xl text-[white]'>
                        -&gt;
                    </h4>
                    <input name='mostPert' className='border-none w-full outline-none text-lg px-2 py-[8px] rounded-md'  onChange={handleChangeMostP} value={mostPert} placeholder={0} type="number" />
                    <button className='text-2xl text-[white]'>
                        <IoHelpCircle />
                    </button>
                </article>
                <article className='flex items-center gap-6 mt-7 w-full'>
                    <h3 className='w-full text-xl text-[white]'>
                        Moderately Pertinent
                    </h3>
                    <h4 className='w-full text-xl text-[white]'>
                        -&gt;
                    </h4>
                    <input name='modPert' className='border-none w-full outline-none text-lg px-2 py-[8px] rounded-md' onChange={handleChangeModP} value={modPert} placeholder={0} type="number" />
                    <button className='text-2xl text-[white]'>
                        <IoHelpCircle />
                    </button>
                </article>
                <article className='flex items-center gap-6 mt-7 w-full'>
                    <h3 className='w-full text-xl text-[white]'>
                        Least Pertinent
                    </h3>
                    <h4 className='w-full text-xl text-[white]'>
                        -&gt;
                    </h4>
                    <input name='leastPert' className='border-none w-full outline-none text-lg px-2 py-[8px] rounded-md' onChange={handleChangeLeastP} value={leastPert} placeholder={0} type="number" />
                    <button className='text-2xl text-[white]'>
                        <IoHelpCircle />
                    </button>
                </article>
                <p className='text-allotrix-std text-sm mt-1'>
                        {errors.pertError}
                    </p>
            </div>
        </section>
        <div className='justify-end flex items-center gap-3 '>
       
                    <button onClick = {prevStep} className='text-lg text-[white] flex items-center gap-3 rounded-lg border-2 border-allotrix-std bg-allotrix-setup py-1 px-5 mt-5 active:scale-95' >
                    <FaArrowLeft /> Prev
                    </button>
            
                    <button onClick={handleNext} className='text-lg text-[white] flex items-center gap-3 rounded-lg border-2 border-allotrix-std bg-allotrix-setup py-1 px-5 mt-5 active:scale-95' >
                    Next <FaArrowRight />
                    </button>

              </div>
    </main>
  )
}

export default Constraints;
