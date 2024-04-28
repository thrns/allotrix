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
    const newCommittees = [...committees];
    newCommittees[index][event.target.name] = event.target.value.toUpperCase();
    setCommittees(newCommittees);
  };

  const handleInputDelegationChange = (index, event) => {
    const newCommittees = [...committees];
    newCommittees[index][event.target.name] = event.target.value;
    setCommittees(newCommittees);
};

  return (
    <>
    <section className="border-2 border-allotrix-std mt-12 rounded-md font-allotrix-font ">
      <nav className="text-lg font-allotrix-font px-4 p-2  rounded-md border-b-2 border-allotrix-std bg-[#242529] text-[white]">
        <div className="flex items-center justify-between">
          <h3 className="flex items-center gap-1">
            Create Committees
          </h3>
          <button
            className="text-sm rounded-lg border border-allotrix-std bg-allotrix-setup p-2"
            onClick={addCommittee}
          >
            Add new
          </button>
        </div>
      </nav>
      <div className="px-5 py-6">
        {committees.map((committee, index) => (
          <article key={index} className="flex flex-col md:flex-row items-center gap-6 mt-2 w-full">
            <input
              name="name"
              placeholder="Committee name"
              type="text"
              value={committee.name}
              onChange={(event) => handleInputChange(index, event)}
              className="border-none w-full outline-none uppercase text-lg px-2 py-[8px] rounded-md"
            />
            <select
              name="delegation"
              value={committee.delegation}
              onChange={(event) => handleInputDelegationChange(index, event)}
              className="border-none w-full outline-none text-lg px-2 py-[10px] rounded-md"
            >
              <option value="Single Delegation">Single Delegation</option>
              <option value="Double Delegation">Double Delegation</option>
            </select>
            <input
              name="members"
              value={committee.members}
              onChange={(event) => handleInputChange(index, event)}
              className="border-none w-full outline-none text-lg px-2 py-[8px] rounded-md"
              placeholder="0"
              type="number"
            />
            <button
              onClick={() => removeCommittee(index)}
              className="text-lg rounded-lg border text-[white] border-allotrix-std bg-allotrix-setup px-4 py-2"
            >
              -
            </button>
          </article>
        ))}
        <p className="text-allotrix-std text-sm mt-1">{errors.committees}</p>
      </div>
     
      
    </section>
     <aside className="justify-end flex items-center gap-3 ">
     {currentStep != 0 && (
       <button
         onClick={prevStep}
         className="text-lg text-[white] flex items-center gap-3 rounded-lg border-2 border-allotrix-std bg-allotrix-setup py-1 px-5 mt-5 active:scale-95"
       >
         <FaArrowLeft /> Prev
       </button>
     )}

     <button
       onClick={handleNext } //handleNext
       className="text-lg text-[white] flex items-center gap-3 rounded-lg border-2 border-allotrix-std bg-allotrix-setup py-1 px-5 mt-5 active:scale-95"
     >
       Next <FaArrowRight />
     </button>
   </aside>
   </>
    
  );
};

export default DeclareCommittee;
