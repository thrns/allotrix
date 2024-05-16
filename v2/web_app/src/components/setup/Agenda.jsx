import {React, useContext, useEffect, useState} from 'react';
import { IoHelpCircle } from 'react-icons/io5';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import { SetupContext } from '../../contexts/SetupContext';
import { Tooltip } from 'react-tooltip';
import TipContent from '../TipContent';


const Agenda = () => {
  const { prevStep, nextStep, agendas, setAgendas, setup } = useContext(SetupContext);

  const [errors, setErrors] = useState({ agendaError: "" });

  const committees = setup.committees;

  const comNames = committees.map((com) => com.name);
  console.log(comNames);

  const handleNext = () => {

    if (Object.values(agendas).some((agenda) => agenda === "")) {
        setErrors((prevErrors) => ({
          ...prevErrors,
          agendaError: "Can't leave agenda fields empty",
        }));
    return
    }
    
    nextStep();
  };
  

  const handleHeight = (e) => {
    let component = e.target;
    if (component) {
      component.style.height = "auto";
      component.style.height = `${component.scrollHeight}px`;
    }
  };

  const handleAgendaChange = (e) => {
    const { name, value } = e.target;
    if (name) {
      setAgendas((prevAgendas) => ({
        ...prevAgendas,
        [name]: value,
      }));
    }
    console.log("AGENDAS: ", agendas);
  };

  return (
    <main>
      <section className="mt-10 border-2 border-allotrix-std rounded-md font-allotrix-font">
        <nav className="text-lg font-allotrix-font px-4 py-2 rounded-md border-b-2 border-allotrix-std bg-[#242529] text-[white]">
          <h3 className="flex items-center gap-1">
            Set Agenda
            <span data-tooltip-id='agenda-tip' className="text-2xl cursor-pointer">
              <IoHelpCircle />
            </span>
            <Tooltip id='agenda-tip' place='right' effect='solid' variant='light' content={<TipContent title={'Agenda'} message={'Our algorithm understands the agenda you provide to allocate delegates. Please ensure you expand any abbreviations.'} />} />
          </h3>
        </nav>
        <article  className='p-4'>
        {comNames.map((comName, index) => (
          <div key={index} className="text-[white]">
            {console.log(comName)}
            <label className="block mb-4 ">
              <h3 className="flex gap-2">
                {comName}
                <span data-tooltip-id={`${comName}-tip`} className="text-xl self-center cursor-pointer">
                  <IoHelpCircle />
                </span>
                <Tooltip id={`${comName}-tip`} place='right' effect='solid' variant='light' content={<TipContent title={`${comName} Agenda`} />} />
              </h3>
              <textarea
                className="resize-none text-[#000] block w-full border border-gray-300 rounded-md p-2"
                rows="1"
                onChange={(e) => {
                  handleAgendaChange(e);
                  handleHeight(e);
                }}
                value={agendas[comName]}
                placeholder="Enter committee Agenda"
                name={comName}
              ></textarea>
            </label>
          
          </div>
        ))}
          <p className='text-allotrix-std text-sm mt-1'>
                        {errors.agendaError}
                    </p>
                  </article>

      </section>

      <div className="justify-end flex items-center gap-3 ">
        <button
          onClick={prevStep}
          className="text-lg text-[white] flex items-center gap-3 rounded-lg border-2 border-allotrix-std bg-allotrix-setup py-1 px-5 mt-5 active:scale-95"
        >
          <FaArrowLeft /> Prev
        </button>

        <button
          onClick={handleNext}
          className="text-lg text-[white] flex items-center gap-3 rounded-lg border-2 border-allotrix-std bg-allotrix-setup py-1 px-5 mt-5 active:scale-95"
        >
          Next <FaArrowRight />
        </button>
      </div>
    </main>
  );
};

export default Agenda;
