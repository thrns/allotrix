import React, { useState, useContext} from 'react';
import AddCommittee from '../components/setup/AddCommittee';
import Constraints from '../components/setup/Constraints';
import CustomInput from '../components/setup/CustomInput';
import InputMethod from '../components/setup/InputMethod';
import {SetupContext} from '../contexts/SetupContext';
import EmailPref from '../components/setup/EmailPref';
import AutomationPref from '../components/setup/AutomationPref';
import FinishingPage from '../components/setup/FinishingPage';

const Setup = () => {

  const {currentStep, setCurrentStep} = useContext(SetupContext)

  const components = [<AddCommittee />, <Constraints />, <InputMethod />, <CustomInput/>, <EmailPref/>, <AutomationPref/>, <FinishingPage/>];

  return (
    <main className='bg-allotrix-setup font-allotrix-font min-h-[100vh] h-full w-full overflow-y-scroll'>      
      <section className='py-28 w-full pl-44 pr-24 flex flex-col'>
        <aside className='flex items-center justify-center gap-4 w-full pb-12'>
        <div className="bg-[#242529] w-full rounded-full h-2.5">
          <div className="bg-allotrix-std h-2.5 rounded-full transition-all duration-100 ease-out"
                 style={{ width: `${((currentStep+2) / components.length) * 100}%` }}></div>
          </div>

          <p className='text-allotrix-text font-bold font-allotrix-font'>
          {Math.floor(((currentStep+2) / components.length) * 100)}%
          </p>
        </aside>

        {components[currentStep]} {/* Render current component */}

      
      </section>
    </main>
  )
}

export default Setup;
