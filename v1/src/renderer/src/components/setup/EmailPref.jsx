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
