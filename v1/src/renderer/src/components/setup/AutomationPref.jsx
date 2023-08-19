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
