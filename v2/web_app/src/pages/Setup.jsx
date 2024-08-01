import React, { useContext, useEffect} from 'react';
import AddCommittee from '../components/setup/AddCommittee';
import Constraints from '../components/setup/Constraints';
import CustomInput from '../components/setup/CustomInput';
import InputMethod from '../components/setup/InputMethod';
import {SetupContext} from '../contexts/SetupContext';
import EmailPref from '../components/setup/EmailPref';
import AutomationPref from '../components/setup/AutomationPref';
import FinishingPage from '../components/setup/FinishingPage';
import Agenda from '../components/setup/Agenda';
import { useNavigate } from 'react-router-dom';
import { CheckMatrix } from '../utils/CheckMatrix';
import { AuthContext } from '../contexts/AuthContext';

const Setup = () => {

  const { currentStep } = useContext(SetupContext);
  const { user } = useContext(AuthContext);

  const navigate = useNavigate();

  useEffect(() => {
    const checkUserMatrix = async () => {
      if(user) {
        const res = await CheckMatrix(user);
        if (res === true) {
          navigate("/dashboard");
        } 
      }
    }

    checkUserMatrix();
  }, []);

  const components = [ <AddCommittee />, <Constraints />,<Agenda/>,  <InputMethod />, <CustomInput/>, <EmailPref/>, <AutomationPref/>, <FinishingPage/>];

  return (
    <main className='bg-allotrix-setup font-allotrix-font min-h-[100vh] h-full w-full overflow-y-scroll'>      
      <section className='py-20 w-full px-36 flex flex-col'>
        <aside className={`flex items-center justify-center gap-4 w-full pb-12 ${currentStep === 7 && 'hidden'}`}>
          <div className="bg-[#242529] w-full rounded-full h-2.5">
            <div className="bg-allotrix-std h-2.5 rounded-full transition-all duration-100 ease-out" style={{ width: `${((currentStep+2) / components.length) * 100}%` }} />
          </div>
          <p className='text-allotrix-text font-bold font-allotrix-font'>
            {
              Math.floor(((currentStep+2) / components.length) * 100)
            }%
          </p>
        </aside>
        {
          components[currentStep]
        }
      </section>
    </main>
  )
}

export default Setup;
