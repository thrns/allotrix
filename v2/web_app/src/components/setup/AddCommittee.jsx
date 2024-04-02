import React, { useContext, useEffect, useRef, useState } from 'react';
import { IoHelpCircle, IoCloseSharp } from 'react-icons/io5';
import { SetupContext } from '../../contexts/SetupContext';
import { FaArrowRight } from 'react-icons/fa';
import { Tooltip } from 'react-tooltip';
import TipContent from '../TipContent';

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
        if(!noRepeat){
            setErrors(prevErrors => ({ ...prevErrors, committees: "Duplicate committees cannot exist!" }));
            return
        }

        for (const committee of committees) {
            if (committee.name === '' || committee.members === '') {
                setErrors({ ...errors, committees: 'Error: Cannot leave a field empty' });
                return;
            } else if (committee.members < 1) {
                setErrors({ ...errors, committees: 'Error: Enter practical values' });
                return;
            } 
        }
      
        nextStep();
      };

    // Validate spreadsheet link
    const validateSpreadsheetLink = (link) => {
        const regex = /^https:\/\/docs\.google\.com\/spreadsheets\/d\/[a-zA-Z0-9-_]+\/?/;
        const regexID = /\/spreadsheets\/d\/([^/]+)/;

        const match = link.match(regexID);
        const spreadsheetIdMain = match && match[1] ? match[1] : "error";
        setSpreadsheetID(spreadsheetIdMain);
        return regex.test(link);
    }

    // onChange spreadsheet link
    const pasteSheetLink = (event) => {
        event.preventDefault();
        const link = event.clipboardData.getData('text/plain');
        setSpreadsheet(link)
        console.log("add coms: ", spreadsheet)
        if(validateSpreadsheetLink(link)) {
            setErrors({...errors, spreadsheet: "Linked successfully"});
            setSheetLinkStatus(true);
        } else {
            setErrors({...errors, spreadsheet: "Error: Please enter a valid link"});
            setSheetLinkStatus(false);
        }
    }

    // Add a committee
    const addCommittee = () => {
        for (const committee of committees) {
            if (committee.name === '' || committee.members === '') {
                setErrors({ ...errors, committees: 'Error: Cannot leave a field empty' });
                return;
            } else if (committee.members < 1) {
                setErrors({ ...errors, committees: 'Error: Enter practical values' });
                return;
            } 
        }
        setErrors({ ...errors, committees: '' });
        setCommittees([...committees, {
            name: ''.toUpperCase(),
            delegation: 'Single Delegation',
            members: null
