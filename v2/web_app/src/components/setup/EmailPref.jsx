import React, { useContext, useEffect, useRef, useState } from 'react';
import { IoHelpCircle, IoCloseSharp } from 'react-icons/io5';
import { SetupContext } from '../../contexts/SetupContext';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import { allotrixDb } from '../../utils/allotrixFirebase';
import { getDoc, doc  } from "firebase/firestore";
import { Tooltip } from 'react-tooltip';
import TipContent from '../TipContent';


const EmailPref = () => {

    const { prevStep, nextStep, setup, allotmentEmailSubject, setAllotmentEmailSubject, reAllotmentEmailSubject, setReAllotmentEmailSubject, email, setEmail, setChosenAllotmentEmailTemplate, chosenAllotmentEmailTemplate, chosenReAllotmentEmailTemplate, setChosenReAllotmentEmailTemplate} = useContext(SetupContext);
    
    

    const [errors, setErrors] = useState({emailError: "", allotmentEmailSubjectError: "",reAllotmentEmailSubjectError: "", allotmentTemplateError: "", reAllotmentTemplateError: ""})

    const [allotmentPopupVisible, setAllotmentPopupVisible] = useState(false);
    const [reAllotmentPopupVisible, setReAllotmentPopupVisible] = useState(false);


    const [allotrixAllotmentEmailTemplates, setAllotrixAllotmentEmailTemplates] = useState({});
    const [allotrixReAllotmentEmailTemplates, setAllotrixReAllotmentEmailTemplates] = useState({});


    const [allotmentTemplateNames, setAllotmentTemplateNames] = useState([]);
    const [reAllotmentTemplateNames, setReAllotmentTemplateNames] = useState([]);


    const [currentAllotmentTemplateNameIndex, setCurrentAllotmentTemplateNameIndex] = useState(0);
    const [currentReAllotmentTemplateNameIndex, setCurrentReAllotmentTemplateNameIndex] = useState(0);


 
    useEffect(() => {
        const fetchEmailTemplates = async () => {
          try {
            const allotmentDocRef = doc(allotrixDb, 'email_templates/allotment-email-templates/free/templates');
            const reAllotmentDocRef = doc(allotrixDb, 'email_templates/re-allotment-email-templates/free/templates');

            const allotmentDocSnap = await getDoc(allotmentDocRef);
            const reAllotmentDocSnap = await getDoc(reAllotmentDocRef);

      
            if (allotmentDocSnap.exists() || reAllotmentDocSnap.exists()) {
              const allotmentData = allotmentDocSnap.data();
              const reAllotmentData = reAllotmentDocSnap.data();

              setAllotrixAllotmentEmailTemplates(allotmentData);
              setAllotrixReAllotmentEmailTemplates(reAllotmentData);

      
              // SET TEMPLATE NAMES
              const allotmentNames = Object.keys(allotmentData);
              const reAllotmentNames = Object.keys(reAllotmentData);

              setAllotmentTemplateNames(allotmentNames);
              setReAllotmentTemplateNames(reAllotmentNames)
            } else {
              console.log("No such document!");
            }
          } catch (error) {
            console.error("Error fetching document:", error);
          }
        };
      
        fetchEmailTemplates();
      }, []);
      console.log(allotmentTemplateNames)
      console.log(reAllotmentTemplateNames)

      console.log("obj:", allotrixAllotmentEmailTemplates)


      
      const handleAllotmentLeftButtonClick = () => {
        setCurrentAllotmentTemplateNameIndex((prevIndex) => (prevIndex === 0 ? allotmentTemplateNames.length - 1 : prevIndex - 1));
      };
    
      const handleAllotmentRightButtonClick = () => {
        setCurrentAllotmentTemplateNameIndex((prevIndex) => (prevIndex === allotmentTemplateNames.length - 1 ? 0 : prevIndex + 1));
      };

      const handleAllotmentChoice = ()=>{
        setChosenAllotmentEmailTemplate(allotrixAllotmentEmailTemplates[allotmentTemplateNames[currentAllotmentTemplateNameIndex]]);
        toggleAllotmentPopup();
      }

      //reallotment handle btn

      const handleReAllotmentLeftButtonClick = () => {
        setCurrentReAllotmentTemplateNameIndex((prevIndex) => (prevIndex === 0 ? reAllotmentTemplateNames.length - 1 : prevIndex - 1));
      };
    
      const handleReAllotmentRightButtonClick = () => {
        setCurrentReAllotmentTemplateNameIndex((prevIndex) => (prevIndex === reAllotmentTemplateNames.length - 1 ? 0 : prevIndex + 1));
      };

    
      const handleReAllotmentChoice = ()=>{
        setChosenReAllotmentEmailTemplate(allotrixReAllotmentEmailTemplates[reAllotmentTemplateNames[currentReAllotmentTemplateNameIndex]]);
        toggleReAllotmentPopup();
      }
    
console.log(setup)


    const toggleAllotmentPopup = () => {
        setAllotmentPopupVisible(!allotmentPopupVisible);
    };

    const toggleReAllotmentPopup = () => {
        setReAllotmentPopupVisible(!reAllotmentPopupVisible);
    };


    const handleFormSubmit = (e) => {      
        e.preventDefault();
       
        if (!email) {
        setErrors(prevErrors => ({ ...prevErrors, emailError: "Email cannot be empty" }));
        return;
        }
        if (!email.includes("@")) {
            setErrors(prevErrors => ({ ...prevErrors, emailError: "Enter a valid email" }));
            return;
        }
        if (!allotmentEmailSubject) {
        setErrors(prevErrors => ({ ...prevErrors, allotmentEmailSubjectError: "Email subject cannot be empty" }));
        return;
        }
        if (!reAllotmentEmailSubject) {
            setErrors(prevErrors => ({ ...prevErrors, reAllotmentEmailSubjectError: "Email subject cannot be empty" }));
            return;
            }
        if (chosenAllotmentEmailTemplate=='') {
            setErrors(prevErrors => ({ ...prevErrors, allotmentTemplateError: "Choose an email template" }));
            return;
        }
        if (chosenReAllotmentEmailTemplate=='') {
            setErrors(prevErrors => ({ ...prevErrors, reAllotmentTemplateError: "Choose an email template" }));
            return;
        }
        nextStep();
        };
      

      const handleEmailInput =(e)=>{
        setEmail(e.target.value)

      }

      const handleAllotmentEmailSubjectInput =(e)=>{
        setAllotmentEmailSubject(e.target.value)
      }

      const handleReAllotmentEmailSubjectInput =(e)=>{
        setReAllotmentEmailSubject(e.target.value)
      }

  return (
    <main>
            <section className='border-2 border-allotrix-std rounded-md font-allotrix-font'>
                <nav className='text-lg font-allotrix-font px-4 py-2 rounded-md border-b-2 border-allotrix-std bg-[#242529] text-[white]'>
                    <h3 className='flex items-center gap-1'>
                        Official email for allotment updates
                        <span data-tooltip-id='emailId-tip' className='text-2xl cursor-pointer'>
                            <IoHelpCircle />
                        </span>
                        <Tooltip id='emailId-tip' place='right' effect='solid' variant='light' content={<TipContent title={'Allotment email'} message={"This email will be CCed on every allotment/reallotment email sent from Allotrix. You will also receive all reallotment requests at this email."} />} />
                    </h3>
                </nav>
                <div className='px-5 py-6'>
                    <article className='flex items-center gap-3'>
                        <input  onChange={handleEmailInput} value={email} className='w-full border-none outline-none text-lg px-2 py-[8px] rounded-md' type="email" placeholder="Enter Email ID here" />
                       
                        
                    </article>
                    <p className={ 'text-allotrix-std text-sm mt-1'}>
                        {errors.emailError}

                    </p>
                </div>
            </section>

            {/*Allotment email subject*/}
            <section className='border-2 border-allotrix-std mt-12 rounded-md font-allotrix-font'>
                <nav className='text-lg font-allotrix-font px-4 py-2 rounded-md border-b-2 border-allotrix-std bg-[#242529] text-[white]'>
                        <h3 className='flex items-center gap-1'>
                            Email Subject for allotment email
                            <span data-tooltip-id='allot-sub-tip' className='text-2xl cursor-pointer'>
                                <IoHelpCircle />
                            </span>
                            <Tooltip id='allot-sub-tip' place='right' effect='solid' variant='light' content={<TipContent message={"This subject will be used for allotment emails."} />} />
                        </h3>
                    </nav>
                    <div className='px-5 py-6'>
                        <article className='flex items-center gap-3'>
                            <input onChange={handleAllotmentEmailSubjectInput} value={allotmentEmailSubject} className='w-full border-none outline-none text-lg px-2 py-[8px] rounded-md' type="text" placeholder="Enter Allotment Subject" />
                        
                            
                        </article>
                        <p className={ 'text-allotrix-std text-sm mt-1'}>
                            {errors.subjectError}
                        </p>
                    </div>

            </section>
            {/*Allotment email subject*/}

            <section className='border-2 border-allotrix-std mt-12 rounded-md font-allotrix-font'>
                <nav className='text-lg font-allotrix-font px-4 py-2 rounded-md border-b-2 border-allotrix-std bg-[#242529] text-[white]'>
                        <h3 className='flex items-center gap-1'>
                            Email Subject for Re-allotment email
                            <span data-tooltip-id='re-allot-sub-tip' className='text-2xl cursor-pointer'>
                                <IoHelpCircle />
                            </span>
                            <Tooltip id='re-allot-sub-tip' place='right' effect='solid' variant='light' content={<TipContent message={"This subject will be used for re-allotment emails. We suggest adding 'RE:' before your subject"} />} />
                        </h3>
                    </nav>
                    <div className='px-5 py-6'>
                        <article className='flex items-center gap-3'>
                            <input onChange={handleReAllotmentEmailSubjectInput} value={reAllotmentEmailSubject} className='w-full border-none outline-none text-lg px-2 py-[8px] rounded-md' type="text" placeholder="RE: Enter Reallotment Subject" />
                        
                            
                        </article>
                        <p className={ 'text-allotrix-std text-sm mt-1'}>
                            {errors.subjectError}
                        </p>
                    </div>

            </section>

            <section className={`border-2 ${chosenAllotmentEmailTemplate=="" ? 'border-allotrix-std' : 'border-[green]'} mt-12 rounded-md font-allotrix-font`}>

                <nav className={`text-lg flex justify-between font-allotrix-font px-4 py-2 rounded-md bg-[#242529] text-[white]`}>
                        <h3 className='flex items-center gap-1'>
                            Your default email template for allotments
                            <span data-tooltip-id='allot-temp-tip' className='text-2xl cursor-pointer'>
                                <IoHelpCircle />
                            </span>
                            <Tooltip id='allot-temp-tip' place='right' effect='solid' variant='light' content={<TipContent message={"This email template will be used as the body for allotment emails"} />} />
                        </h3>
                        <button onClick={toggleAllotmentPopup} className={`text-sm rounded-lg border ${chosenAllotmentEmailTemplate=="" ? 'border-allotrix-std' : 'border-[green]'} bg-allotrix-setup p-2`}>
                        {chosenAllotmentEmailTemplate !== "" ? (allotmentTemplateNames[currentAllotmentTemplateNameIndex] && allotmentTemplateNames[currentAllotmentTemplateNameIndex].length > 25 ? allotmentTemplateNames[currentAllotmentTemplateNameIndex].substring(0, 25) + "..." : allotmentTemplateNames[currentAllotmentTemplateNameIndex]) : "Choose a template"}
                        </button>
                </nav>
                <div className={`${allotmentPopupVisible ? 'visible' : 'hidden'} flex flex-col justify-center align-center gap-2 p-4 text-[#fff]`}>
                    
                    <div className='flex gap-2 justify-center text-xl'>
                        <button onClick={handleAllotmentLeftButtonClick}><FaArrowLeft/></button>
                        <h3>{allotmentTemplateNames[currentAllotmentTemplateNameIndex]}</h3>
                        <button onClick={handleAllotmentRightButtonClick}><FaArrowRight/></button>
                    </div>
                    <iframe className='min-h-[25em] h-fit w-full bg-allotrix-bg' srcDoc={allotrixAllotmentEmailTemplates[allotmentTemplateNames[currentAllotmentTemplateNameIndex]]}/>
                    <div className='flex justify-between align-center'>
                        <h1>Choose an allotment template</h1>
                        <button onClick={handleAllotmentChoice} className='text-sm rounded-lg border border-[green] bg-allotrix-setup p-2'>Choose</button>
                    </div>
                    
                </div >
                <p className={ 'text-allotrix-std text-sm mt-1 ml-4'}>
                            {errors.allotmentTemplateError}
                        </p>
            </section>
            {/* re allotment email temp */}
            <section className={`border-2 ${chosenReAllotmentEmailTemplate=="" ? 'border-allotrix-std' : 'border-[green]'} mt-12 rounded-md font-allotrix-font`}>

                <nav className={`text-lg flex justify-between font-allotrix-font px-4 py-2 rounded-md bg-[#242529] text-[white]`}>
                        <h3 className='flex items-center gap-1'>
                            Your default email template for re-allotments
                            <span data-tooltip-id='re-allot-temp-tip' className='text-2xl cursor-pointer'>
                                <IoHelpCircle />
                            </span>
                            <Tooltip id='re-allot-temp-tip' place='right' effect='solid' variant='light' content={<TipContent message={"This email template will be used as the body for re-allotment emails"} />} />
                        </h3>
                        <button onClick={toggleReAllotmentPopup} className={`text-sm rounded-lg border ${chosenReAllotmentEmailTemplate=="" ? 'border-allotrix-std' : 'border-[green]'} bg-allotrix-setup p-2`}>
                        {chosenReAllotmentEmailTemplate !== "" ? (reAllotmentTemplateNames[currentReAllotmentTemplateNameIndex] && reAllotmentTemplateNames[currentReAllotmentTemplateNameIndex].length > 25 ? reAllotmentTemplateNames[currentReAllotmentTemplateNameIndex].substring(0, 25) + "..." : reAllotmentTemplateNames[currentReAllotmentTemplateNameIndex]) : "Choose a template"}
                        </button>
                </nav>
                <div className={`${reAllotmentPopupVisible ? 'visible' : 'hidden'} flex flex-col justify-center align-center gap-2 p-4 text-[#fff]`}>
                    
                    <div className='flex gap-2 justify-center text-xl'>
                        <button onClick={handleReAllotmentLeftButtonClick}><FaArrowLeft/></button>
                        <h3>{reAllotmentTemplateNames[currentReAllotmentTemplateNameIndex]}</h3>
                        <button onClick={handleReAllotmentRightButtonClick}><FaArrowRight/></button>
                    </div>
                    <iframe className='min-h-[25em] h-fit w-full bg-allotrix-bg' srcDoc={allotrixReAllotmentEmailTemplates[reAllotmentTemplateNames[currentReAllotmentTemplateNameIndex]]}/>
                    <div className='flex justify-between align-center'>
                        <h1>Choose a Re-allotment template</h1>
                        <button onClick={handleReAllotmentChoice} className='text-sm rounded-lg border border-[green] bg-allotrix-setup p-2'>Choose</button>
                    </div>
                    
                </div >
                <p className={ 'text-allotrix-std text-sm mt-1 ml-4'}>
                            {errors.reAllotmentTemplateError}
                        </p>
            </section>

            <section>
            <div className='justify-end flex items-center gap-3 '>
       
                <button onClick = {prevStep} className='text-lg text-[white] flex items-center gap-3 rounded-lg border-2 border-allotrix-std bg-allotrix-setup py-1 px-5 mt-5 active:scale-95' >
                <FaArrowLeft /> Prev
                </button>

                <button onClick = {handleFormSubmit} className='text-lg text-[white] flex items-center gap-3 rounded-lg border-2 border-allotrix-std bg-allotrix-setup py-1 px-5 mt-5 active:scale-95' >
                Next <FaArrowRight />
                </button>

            </div>

            </section>

        </main>
  )
}

export default EmailPref