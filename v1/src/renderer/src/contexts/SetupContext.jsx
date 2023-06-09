import React, { createContext, useContext,  useEffect, useState } from 'react';
import { allotrixRealDb, allotrixDb } from '../utils/allotrixFirebase';
import { doc, setDoc, updateDoc, getDoc } from 'firebase/firestore';
import { ref, set } from 'firebase/database';
import { AuthContext } from './AuthContext';
// import fs from "fs";
// import path from "path";



// REMOVE IF NOT USEFUL
// const fileName = "setupTemp.json"
// const documentsPath = path.join(process.env.HOME || process.env.USERPROFILE, 'Documents');
// const targetFolderPath = path.join(documentsPath, "Allotrix");
// const filePath = path.join(targetFolderPath, fileName);

// if (!fs.existsSync(filePath)) {
//     createFileInFolder("Allotrix", fileName, JSON.stringify({}))
//   }
//   else{
//    console.log("file exists")
  
//   }
//======

export const SetupContext = createContext();

const SetupState = ({ children }) => {

    const UserData = useContext(AuthContext);
    const user = UserData.user



    //Add com page
    const [spreadsheet, setSpreadsheet] = useState(null);
    const [spreadsheetID, setSpreadsheetID] = useState(null);


    const [committees, setCommittees] = useState([{
        name: '',
        delegation: 'Single Delegation',
        members: ''
    },
    {
        name: '',
        delegation: 'Single Delegation',
        members: ''
    }
]);
    //navigation buttons 
    const [currentStep, setCurrentStep] = useState(0);
    const [sheetLinkStatus, setSheetLinkStatus] = useState(false);

    //constraints page
    const [mostPert, setMostPert] = useState(null)
    const [modPert, setModPert] = useState(null)
    const [leastPert, setLeastPert] = useState(null)

    //matrix page
    const [comSize, setComSize] = useState({})

    const [countryData, setCountryData] = useState([])

    //emailPref page
    const [email, setEmail] = useState("")
    const [emailSubject, setEmailSubject] = useState("")

    //automation pref page 
    const [automationPreference, setautomationPreference] = useState("WaitList")
    const [chosenEmailTemplate, setChosenEmailTemplate] = useState("")

    const [matrixData, setMatrixData] = useState(false);

    const [setup, setSetup] = useState({
        sheet: spreadsheet,
        committees: committees,
        constraints: {mostPertinent: mostPert, moderatelyPertinent: modPert, leastPertinent: leastPert},
        countryData: countryData,
        countryDataSize: comSize,
        email: email,
        emailSubject: emailSubject,
        emailHtml: chosenEmailTemplate,
        automationPreference: automationPreference,

    });
    
    
    // Update -> Sheet id changes

    useEffect(() => {

        setSetup(prevSetup => ({
          ...prevSetup,
          sheet: spreadsheetID
        }));
      }, [spreadsheetID]);

    // Update -> pert changes
      useEffect(()=>{
        setSetup(prevSetup => ({
            ...prevSetup,
            constraints: {
                mostPertinent: mostPert,
                moderatelyPertinent: modPert,
                leastPertinent: leastPert
              }
            
          }));
        
      }, [mostPert, modPert, leastPert])
    
      // Update -> committees change
      useEffect(() => {
        const updatedCommittees = committees.map(committee => {
            if (committee.delegation.toLowerCase().includes("double delegation")) {
                if (!committee.name.toLowerCase().includes("double delegation")){
                    return {
                        ...committee,
                        name: `${committee.name} - Double Delegation`
                  };
            }
           
          }
          return committee;
        });
      
        setSetup(prevSetup => ({
          ...prevSetup,
          committees: updatedCommittees
        }));


      }, [committees]);
      


    // Update -> matrix changes
    useEffect(() => {
        setSetup(prevSetup => ({
          ...prevSetup,
          countryData: countryData
        }));
      }, [countryData]);

    // Update -> matrix changes (size)

    useEffect(() => {
        setSetup(prevSetup => ({
          ...prevSetup,
          countryDataSize: comSize
        }));
      }, [comSize]);


    //update -> email changes
     useEffect(()=>{
        setSetup(prevSetup => ({
            ...prevSetup,
            email: email
            
          }));
        
      }, [email])
    


    //update -> email subject changes
    useEffect(()=>{
        setSetup(prevSetup => ({
            ...prevSetup,
            emailSubject: emailSubject
            
          }));
        
      }, [emailSubject])

    //update -> email template changes
    useEffect(()=>{
        setSetup(prevSetup => ({
            ...prevSetup,
            emailHtml: chosenEmailTemplate
            
          }));
        
      }, [chosenEmailTemplate])
    
    

    //update -> automation preference changes
     useEffect(()=>{
        setSetup(prevSetup => ({
            ...prevSetup,
            automationPreference: automationPreference
            
          }));
        
      }, [automationPreference])
    




    //button fucntions 

    const nextStep = () => {
        setCurrentStep(currentStep + 1);
    };

    const prevStep = () => {
        if(currentStep < 0){
            setCurrentStep(0)
        }
        setCurrentStep(currentStep - 1);
    };

    //============Push data to firebase=========


  

    async function writeSetUpDataToRealDb(UID, displayName, photo) {
        try {
            let MatrixData = countryData
            //============cleaning matrix data==================
            let DupMatrix = {};

            for (let committee in MatrixData) {
              if (!DupMatrix.hasOwnProperty(committee)) {
                DupMatrix[committee] = {};
              }
              for (let pertinency in MatrixData[committee]) {
                if (!DupMatrix.hasOwnProperty(pertinency)) {
                  DupMatrix[committee][pertinency] = [];
                }
                for (let country of MatrixData[committee][pertinency]) {
                  if (!DupMatrix[committee][pertinency].includes(country)) {
                    DupMatrix[committee][pertinency].push(country);
                  }
                }
              }
            }
          
            MatrixData = DupMatrix;
          
            for (let committee in MatrixData) {
              const mostPertinent = MatrixData[committee]["mostPertinent"];
              const moderatelyPertinent = MatrixData[committee]["moderatelyPertinent"];
              const leastPertinent = MatrixData[committee]["leastPertinent"];
          
              const filteredModeratelyPertinent = moderatelyPertinent.filter(
                (country) => !mostPertinent.includes(country),
              );
          
              const filteredLeastPertinent = leastPertinent.filter(
                (country) => !moderatelyPertinent.includes(country),
              );
