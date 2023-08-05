import React, { useContext, useEffect, useRef, useState } from 'react';
import { IoHelpCircle, IoCloseSharp } from 'react-icons/io5';
import { SetupContext } from '../../contexts/SetupContext';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';
const AddCommittee = () => {
    
    const { committees, setCommittees, setSpreadsheet, spreadsheet, nextStep, sheetLinkStatus, setSheetLinkStatus, setSpreadsheetID,} = useContext(SetupContext);
    const [errors, setErrors] = useState({ spreadsheet: '', committees: '' });
    const InputRef = useRef(null);
    //const NextBtnRef = useRef(null);


    
    const handleNext = () => {
        setErrors({ spreadsheet: '', committees: '' });

        let committeeNames = new Set();
        let validComs = true; 
        let noRepeat = true; 


        for (const committee of committees) {
            // Check if the committee has the "members" property and it is not empty
            if (!committee.hasOwnProperty("members") || committee.members === "") {
              validComs = false;
              console.log(`Committee ${committee.name} is invalid because it is missing the members property or members is empty.`);
              break;
            }
          
            // Check for duplicate committee names
            if (committeeNames.has(committee.name)) {
                noRepeat = false;
                break;
            } else {
              committeeNames.add(committee.name);
            }
        }

        if (!sheetLinkStatus) {
          setErrors(prevErrors => ({ ...prevErrors, spreadsheet: "Error: Please enter a valid link" }));
          return;
        }
      
        if (!validComs) {
          setErrors(prevErrors => ({ ...prevErrors, committees: "Can't leave committee fields empty" }));
          return;
        }
