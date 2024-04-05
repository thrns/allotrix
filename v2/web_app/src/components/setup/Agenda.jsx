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
