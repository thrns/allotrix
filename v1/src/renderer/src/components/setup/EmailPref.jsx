import React, { useContext, useEffect, useRef, useState } from 'react';
import { IoHelpCircle, IoCloseSharp } from 'react-icons/io5';
import { SetupContext } from '../../contexts/SetupContext';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import { allotrixDb } from '../../utils/allotrixFirebase';
import { getDoc, doc  } from "firebase/firestore";


const EmailPref = () => {

    const { prevStep, nextStep, emailSubject, setEmailSubject, email, setEmail, setChosenEmailTemplate, chosenEmailTemplate} = useContext(SetupContext);
    
    

    const [errors, setErrors] = useState({emailError: "", subjectError: "", templateError: ""})

    const [popupVisible, setPopupVisible] = useState(false);

    const [allotrixEmailTemplates, setAllotrixEmailTemplates] = useState({});

    const [templateNames, setTemplateNames] = useState([]);

    const [currentTemplateNameIndex, setCurrentTemplateNameIndex] = useState(0);


 
    useEffect(() => {
        const fetchEmailTemplates = async () => {
          try {
            const docRef = doc(allotrixDb, 'email_templates', 'free');
            const docSnap = await getDoc(docRef);
      
            if (docSnap.exists()) {
              const data = docSnap.data();
              setAllotrixEmailTemplates(data);
      
              // SET TEMPLATE NAMES
              const names = Object.keys(data);
              setTemplateNames(names);
            } else {
              console.log("No such document!");
            }
          } catch (error) {
            console.error("Error fetching document:", error);
          }
        };
      
        fetchEmailTemplates();
      }, []);
      console.log(templateNames)
      console.log("obj:", allotrixEmailTemplates)


      
      const handleLeftButtonClick = () => {
        setCurrentTemplateNameIndex((prevIndex) => (prevIndex === 0 ? templateNames.length - 1 : prevIndex - 1));
      };
    
      const handleRightButtonClick = () => {
        setCurrentTemplateNameIndex((prevIndex) => (prevIndex === templateNames.length - 1 ? 0 : prevIndex + 1));
      };

      const handleChoice = ()=>{
        setChosenEmailTemplate(allotrixEmailTemplates[templateNames[currentTemplateNameIndex]]);
        togglePopup();
      }
    



    const togglePopup = () => {
        setPopupVisible(!popupVisible);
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
        if (!emailSubject) {
        setErrors(prevErrors => ({ ...prevErrors, subjectError: "Email subject cannot be empty" }));
        return;
        }
        if (chosenEmailTemplate=='') {
            setErrors(prevErrors => ({ ...prevErrors, templateError: "Choose an email template" }));
            return;
            }
        nextStep();
        };
      

      const handleEmailInput =(e)=>{
        setEmail(e.target.value)

      }

      const handleEmailSubjectInput =(e)=>{
        setEmailSubject(e.target.value)
      }

  return (
    <main>
            <section className='border-2 border-allotrix-std rounded-md font-allotrix-font'>
                <nav className='text-lg font-allotrix-font px-4 py-2 rounded-md border-b-2 border-allotrix-std bg-[#242529] text-[white]'>
                    <h3 className='flex items-center gap-1'>
                        Official email for allotment updates
                        <span className='text-2xl'>
                            <IoHelpCircle />
                        </span>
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
            <section className='border-2 border-allotrix-std mt-12 rounded-md font-allotrix-font'>
                <nav className='text-lg font-allotrix-font px-4 py-2 rounded-md border-b-2 border-allotrix-std bg-[#242529] text-[white]'>
                        <h3 className='flex items-center gap-1'>
                            Email Subject for allotment email
                            <span className='text-2xl'>
                                <IoHelpCircle />
                            </span>
                        </h3>
                    </nav>
                    <div className='px-5 py-6'>
                        <article className='flex items-center gap-3'>
                            <input onChange={handleEmailSubjectInput} value={emailSubject} className='w-full border-none outline-none text-lg px-2 py-[8px] rounded-md' type="text" placeholder="Enter Allotment Subject" />
                        
                            
                        </article>
                        <p className={ 'text-allotrix-std text-sm mt-1'}>
                            {errors.subjectError}
                        </p>
                    </div>

            </section>

            <section className={`border-2 ${chosenEmailTemplate=="" ? 'border-allotrix-std' : 'border-[green]'} mt-12 rounded-md font-allotrix-font`}>
