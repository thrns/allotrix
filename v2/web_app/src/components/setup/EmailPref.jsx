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
