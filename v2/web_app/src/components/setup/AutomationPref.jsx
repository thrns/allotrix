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
                <article className='flex items-center gap-6 mt-2 text-[#fff] w-full'>
                    <h1 className='text-xl'>
                    When committee Preference fails
                    </h1>
                    <select
                        name='automationPreference'
                        id="automationPreference"
                        value={automationPreference}
                        onChange={handleSelectChange}
                        className='border-none text-[#000] w-full outline-none text-lg px-4 py-[10px] rounded-md'
                    >
                        <option value="Put in waitList">Put in waitList</option>
                        <option value="Allot the closest country to delegate's preference">Allot the closest country to delegate's preference</option>
                        <option value="Proceed with next committee perference">Proceed with next committee perference</option>
                    </select>
                                
                </article>
                   
                </div>
            </section>

           

            <section>
            <div className='justify-end flex items-center gap-3 '>
       
                <button onClick = {prevStep} className='text-lg text-[white] flex items-center gap-3 rounded-lg border-2 border-allotrix-std bg-allotrix-setup py-1 px-5 mt-5 active:scale-95' >
                <FaArrowLeft /> Prev
                </button>

                <Popup overlayStyle={{background: 'rgba(0, 0, 0, .5)'}} trigger={<button className='text-lg text-[white] flex items-center gap-3 rounded-lg border-2 border-allotrix-std bg-allotrix-setup py-1 px-5 mt-5 active:scale-95' >
                    Finish <FaArrowRight />
                </button>} modal nested>
                    {
                        (close) => (
                            <Confirmation title={'Are you sure you want to finish your setup?'} onNo={()=>close()} onYes={() => setConfirmed(!confirmed)} />
                        )
                    }
                </Popup>

            </div>

            </section>

        </main>
  )
}

export default AutomationPref