import {React, useContext, useEffect, useState} from 'react'
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import { SetupContext } from '../../contexts/SetupContext';
import { IoHelpCircle } from 'react-icons/io5';

const CustomInput = () => {

    const { prevStep, nextStep, setup, comSize, setComSize, countryData,  setCountryData } = useContext(SetupContext); //const committeeData = setup.committees;
    const committeeData = setup.committees;


    const [errors, setErrors] = useState({matrixError: ""})

    useEffect(() => {
      
      //obj for tracking countries in matrix 
      const startingCountryData = committeeData.reduce((acc, committee) => {

        let committeeName = committee.name;
        console.log(committeeName)
        

        acc[committeeName] = {
          mostPertinent: [],
          moderatelyPertinent: [],
          leastPertinent: [],
        };

        console.log("acc", acc)
        console.log("country data", countryData)

        return acc;
      }, {});
      console.log("country data", countryData)

      //obj for com size tracking
      const CommitteeSizeData = Object.fromEntries(
        committeeData.map(committee => [
          committee.name,
          0
        ])
      );
      if (Object.keys(countryData).length === 0) {
        setCountryData(startingCountryData);
        setComSize(CommitteeSizeData)


      }
    }, [committeeData]);



    const handleNext = () => {
      // Iterate over each key in countryData
      for (const committeeName in countryData) {

        const committee = countryData[committeeName];
    
        if (
          committee.mostPertinent.length === 0 ||
          committee.moderatelyPertinent.length === 0 ||
