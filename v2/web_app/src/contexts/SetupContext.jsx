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
//   
  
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

    //agendas page
    const [agendas, setAgendas] = useState([]);

    //matrix page
    const [comSize, setComSize] = useState({})

    const [countryData, setCountryData] = useState([])

    //emailPref page
    const [email, setEmail] = useState("")
    const [allotmentEmailSubject, setAllotmentEmailSubject] = useState("")
    const [reAllotmentEmailSubject, setReAllotmentEmailSubject] = useState("")

    //automation pref page 
    const [automationPreference, setautomationPreference] = useState("WaitList")
    const [chosenAllotmentEmailTemplate, setChosenAllotmentEmailTemplate] = useState("")
    const [chosenReAllotmentEmailTemplate, setChosenReAllotmentEmailTemplate] = useState("")

    const [matrixData, setMatrixData] = useState(false);

    const [Authenticated, setAuthenticated] = useState(true)


    const [setup, setSetup] = useState({
        sheet: spreadsheet,
        committees: committees,
        constraints: {mostPertinent: mostPert, moderatelyPertinent: modPert, leastPertinent: leastPert},
        agenda: agendas,
        countryData: countryData,
        countryDataSize: comSize,
        email: email,
        allotmentEmailSubject: allotmentEmailSubject,
        reAllotmentEmailSubject:reAllotmentEmailSubject,
        allotmentEmailHtml: chosenAllotmentEmailTemplate,
        reAllotmentEmailHtml: chosenReAllotmentEmailTemplate,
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

      // Update -> agenda changes
      useEffect(()=>{
        setSetup(prevSetup => ({
            ...prevSetup,
            agenda: agendas
              
            
          }));

        
      }, [agendas])
    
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
            allotmentEmailSubject: allotmentEmailSubject
