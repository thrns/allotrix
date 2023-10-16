import {React, useContext} from 'react';
import { IoHelpCircle } from 'react-icons/io5';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import { SetupContext } from '../../contexts/SetupContext';

const InputMethod = () => {
  const {prevStep, nextStep } = useContext(SetupContext);

  return (
    <main>
        <section className='border-2 border-allotrix-std rounded-md font-allotrix-font'>
        <nav className='text-lg font-allotrix-font px-4 py-2 rounded-md border-b-2 border-allotrix-std bg-[#242529] text-[white]'>
                    <h3 className='flex items-center gap-1'>
