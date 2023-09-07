import {React, useContext, useEffect, useState} from 'react';
import { IoHelpCircle } from 'react-icons/io5';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import { SetupContext } from '../../contexts/SetupContext';

const Constraints = () => {

    const { prevStep, nextStep, mostPert, setMostPert, modPert, setModPert, leastPert, setLeastPert} = useContext(SetupContext);

    const [errors, setErrors] = useState({pertError: ""})
  

   const handleNext = () => {
    if (!mostPert || !modPert || !leastPert){ 
        setErrors({...errors, pertError : "Can't leave pertinency fields empty"})
    }
    else{
        nextStep();
    }

   }
    
   

    const handleChangeMostP= (e)=>{
        const value = e.target.value;
        setMostPert(value)
