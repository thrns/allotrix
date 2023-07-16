import React, { useContext, useEffect, useRef, useState } from 'react';
import { IoHelpCircle, IoCloseSharp } from 'react-icons/io5';
import { SetupContext } from '../../contexts/SetupContext';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';


const AutomationPref = () => {

    const { prevStep,nextStep, automationPreference, setautomationPreference,} = useContext(SetupContext);
    

    const handleFinish = () => {
        const isConfirmed = window.confirm("Are you sure you want to finish?");
        if (isConfirmed) {
            nextStep()
        }
    }
    
      
      const handleSelectChange = (e) => {
        const value = e.target.value
        console.log("value", value)

        setautomationPreference(value)
    };

      

  return (
    <main>
        

            <section className='border-2 border-allotrix-std rounded-md font-allotrix-font'>
                <nav className='text-lg font-allotrix-font px-4 py-2 rounded-md border-b-2 border-allotrix-std bg-[#242529] text-[white]'>
                    <h3 className='flex items-center gap-1'>
                        Automation Preference
                        <span className='text-2xl'>
                            <IoHelpCircle />
                        </span>
                    </h3>
                </nav>
                <div className='px-5 py-6'>
                <article className='flex items-center gap-6 mt-2 text-[#fff] w-full'>
                    <h1 className='text-xl'>
                    When the preference of a delegate fails,  add them to:
                    </h1>
                    <select
                        name='automationPreference'
                        id="automationPreference"
                        value={automationPreference}
                        onChange={handleSelectChange}
                        className='border-none text-[#000] w-full outline-none text-lg px-4 py-[10px] rounded-md'
                    >
                        <option value="WaitList">WaitList</option>
                        <option value="Drop pertinency and allot in same committee">Drop pertinency and Allot In Same Committee</option>
                        <option value="Retain pertinency and allot in another committee">Retain Pertinency and allot in another Committee</option>
                    </select>
                                
                </article>
                   
                </div>
            </section>
            

            <section>
            <div className='justify-end flex items-center gap-3 '>
       
                <button onClick = {prevStep} className='text-lg text-[white] flex items-center gap-3 rounded-lg border-2 border-allotrix-std bg-allotrix-setup py-1 px-5 mt-5 active:scale-95' >
                <FaArrowLeft /> Prev
                </button>

                <button onClick = {handleFinish} className='text-lg text-[white] flex items-center gap-3 rounded-lg border-2 border-allotrix-std bg-allotrix-setup py-1 px-5 mt-5 active:scale-95' >
                Finish <FaArrowRight />
                </button>

            </div>

            </section>

        </main>
  )
}

export default AutomationPref