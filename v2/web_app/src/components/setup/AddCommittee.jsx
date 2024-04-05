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
        }]);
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

    const handleClear = ()=>{
        setSheetLinkStatus(false)
        InputRef.current.value = "";
        setSpreadsheet("");
        setErrors("");
    }
   

    return (
        <main>
            <section className='border-2 border-allotrix-std rounded-md font-allotrix-font'>
                <nav className='text-lg font-allotrix-font px-4 py-2 rounded-md border-b-2 border-allotrix-std bg-[#242529] text-[white]'>
                    <h3 className='flex items-center gap-1'>
                        Enter spreadsheet link
                        <span data-tooltip-id='spreadsheet-tip' className='text-2xl cursor-pointer'>
                            <IoHelpCircle />
                        </span>
                        <Tooltip id='spreadsheet-tip' place='right' effect='solid' variant='light' content={<TipContent title={'SpreadSheet'} message={'Please share your Google Sheets (spreadsheet) link with editor access. This is to connect your sheet with Allotrix.'} />} />
                    </h3>
                </nav>
                <div className='px-5 py-6'>
                    <article className='flex items-center gap-3'>
                        <input ref ={InputRef} value={spreadsheet} className='w-full border-none outline-none text-lg px-2 py-[8px] rounded-md' type="text" placeholder="Paste your drive link here" onPaste={pasteSheetLink} readOnly />
                        <button onClick={handleClear} className='rounded-md text-2xl text-[white] px-4 py-[8px] border-[1px] border-allotrix-std bg-allotrix-bg active:scale-95'>
                            <IoCloseSharp/>
                        </button>
                        <div className={`${sheetLinkStatus ? 'bg-[#039500]' : 'bg-allotrix-std'} rounded-md text-lg text-[white] px-4 py-[8px]`}>
                            {
                                spreadsheet ? (sheetLinkStatus ? <>Linked</> : <>Invalid</>) : <>Link</>
                            }
                        </div>
                    </article>
                    <p className={`${sheetLinkStatus ? 'text-[#039500]' : 'text-allotrix-std'} text-sm mt-1`}>
                        {errors.spreadsheet}
                    </p>
                </div>
            </section>
            <section className='border-2 border-allotrix-std mt-12 rounded-md font-allotrix-font'>
                <nav className='text-lg font-allotrix-font px-4 py-2 rounded-md border-b-2 border-allotrix-std bg-[#242529] text-[white]'>
                    <div className='flex items-center justify-between'>
                        <h3 className='flex items-center gap-1'>
                            Create Committees
                            <span data-tooltip-id='committees-tip' className='text-2xl cursor-pointer'>
                                <IoHelpCircle />
                            </span>
                            <Tooltip id='committees-tip' place='right' effect='solid' variant='light' content={<TipContent title={'Committee Matrix'} message={'Please list your committees (abbreviations are recommended for readability), their types, and sizes. Note: size is important if you are using Alllotrix to generate country matrix.'} />} />
                        </h3>
                        <button className='text-sm rounded-lg border border-allotrix-std bg-allotrix-setup p-2' onClick={addCommittee}>
                            Add new
                        </button>
                    </div>
                </nav>
                <div className='px-5 py-6'>
                    {
                        committees.map((committee, index) => (
                            <article key={index} className='flex items-center gap-6 mt-2 w-full'>
                                <input name='name' placeholder='Committee name' type="text" value={committee.name} onChange={(event) => handleInputChange(index, event)} className='border-none w-full outline-none uppercase text-lg px-2 py-[8px] rounded-md' />
                                <select name='delegation' value={committee.delegation} onChange={(event) => handleInputDelegationChange(index, event)} className='border-none w-full outline-none text-lg px-2 py-[10px] rounded-md'>
                                    <option value="Single Delegation">Single Delegation</option>
                                    <option value="Double Delegation">Double Delegation</option>
                                </select>
                                <input name='members' value={committee.members} onChange={(event) => handleInputChange(index, event)} className='border-none w-full outline-none text-lg px-2 py-[8px] rounded-md' placeholder='0' type="number" />
                                <button onClick={() => removeCommittee(index)} className='text-lg rounded-lg border text-[white] border-allotrix-std bg-allotrix-setup px-4 py-2'>
                                    -
                                </button>
                            </article>
                        ))
                    }
                    <p className='text-allotrix-std text-sm mt-1'>
                        {errors.committees}
                    </p>
                </div>
                
            </section>
            <div className='justify-end flex items-center gap-3 '>
                    <button  onClick={handleNext} className='text-lg text-[white] flex items-center gap-3 rounded-lg border-2 border-allotrix-std bg-allotrix-setup py-1 px-5 mt-5 active:scale-95' >
                    Next <FaArrowRight />
                    </button>

              </div>
        </main>
    );
};

export default AddCommittee;
