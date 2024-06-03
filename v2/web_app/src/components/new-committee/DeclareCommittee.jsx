import React, { useContext, useEffect, useRef, useState } from "react";
import { IoHelpCircle, IoCloseSharp } from "react-icons/io5";
import { SetupContext } from "../../contexts/SetupContext";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { NewCommitteeContext } from "../../contexts/NewCommitteeContext";

const DeclareCommittee = () => {
  const {
    prevStep,
    nextStep,
    currentStep
  } = useContext(SetupContext);

  const {
    committees,
    setCommittees,

  } = useContext(NewCommitteeContext);

  const [errors, setErrors] = useState({committees: "" });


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

  
  
    if (!validComs) {
      setErrors(prevErrors => ({ ...prevErrors, committees: "Can't leave committee fields empty" }));
      return;
    }
    if(!noRepeat){
        setErrors(prevErrors => ({ ...prevErrors, committees: "Duplicate committees cannot exist!" }));
        return
    }
  
    nextStep();
  };

  // Add a committee
  const addCommittee = () => {
    for (const committee of committees) {
      if (committee.name === "" || committee.members === "") {
        setErrors({
          ...errors,
          committees: "Error: Cannot leave a field empty",
        });
        return;
      }
    }
    setErrors({ ...errors, committees: "" });
    setCommittees([
      ...committees,
      {
        name: "".toUpperCase(),
        delegation: "Single Delegation",
        members: null,
      },
    ]);
  };

  // Remove a committee
  const removeCommittee = (index) => {
    const newCommittees = [...committees];
    newCommittees.splice(index, 1);
    setCommittees(newCommittees);
  };

  // onChange for inputs
  const handleInputChange = (index, event) => {
