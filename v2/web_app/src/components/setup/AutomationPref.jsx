import React, { useContext, useEffect, useRef, useState } from 'react';
import { IoHelpCircle} from 'react-icons/io5';
import { SetupContext } from '../../contexts/SetupContext';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import { Tooltip } from 'react-tooltip';
import TipContent from '../TipContent';
import Popup from 'reactjs-popup';
import Confirmation from '../Confirmation';


const AutomationPref = () => {

    const { prevStep,nextStep, automationPreference, setautomationPreference, Authenticated, setAuthenticated} = useContext(SetupContext);

    const [confirmed, setConfirmed] = useState(false);
    
    

    useEffect(() => {
        if(confirmed) {
            nextStep();
        }
    }, [confirmed])
    
      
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
                        <span data-tooltip-id='pref-tip' className='text-2xl cursor-pointer'>
                            <IoHelpCircle />
                        </span>
                        <Tooltip id='pref-tip' place='right' effect='solid' variant='light' content={<TipContent title={'"Delegate to the closest country"(Recommended)'} message={"Decide what happens when your delegate's allotment fails. There could be many reasons for the failure, but when it does, you have the control."} />} />
                    </h3>
                </nav>
                <div className='px-5 py-6'>
