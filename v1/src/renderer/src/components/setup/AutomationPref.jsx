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
