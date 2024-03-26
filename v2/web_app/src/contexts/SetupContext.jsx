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
            
          }));
        
      }, [allotmentEmailSubject])

    //update -> re-allotment email subject changes
    useEffect(()=>{
      setSetup(prevSetup => ({
          ...prevSetup,
          reAllotmentEmailSubject: reAllotmentEmailSubject
          
        }));
      
    }, [reAllotmentEmailSubject])

    //update -> allotment email template changes
    useEffect(()=>{
        setSetup(prevSetup => ({
            ...prevSetup,
            allotmentEmailHtml: chosenAllotmentEmailTemplate
            
          }));
        
      }, [chosenAllotmentEmailTemplate])

     //update -> re allotment email template changes
     useEffect(()=>{
      setSetup(prevSetup => ({
          ...prevSetup,
          reAllotmentEmailHtml: chosenReAllotmentEmailTemplate
          
        }));
      
    }, [chosenReAllotmentEmailTemplate])
    
    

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
            let Agendas = agendas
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
          
              MatrixData[committee]["moderatelyPertinent"] = filteredModeratelyPertinent;
              MatrixData[committee]["leastPertinent"] = filteredLeastPertinent;
            }
            //===================matrix data cleaned==================

        
          const displayNameMatrixRef = ref(allotrixRealDb, `matrixData/${UID}/displayName`);
          const photoURLMatrixRef = ref(allotrixRealDb, `matrixData/${UID}/PhotoURL`);

          const committeeAgendaRef = ref(allotrixRealDb, `matrixData/${UID}/committeeAgenda`);
          const constraintsMatrixRef = ref(allotrixRealDb, `matrixData/${UID}/constraints`);



      
          await set(constraintsMatrixRef, {mostPertinent: mostPert, moderatelyPertinent: modPert, leastPertinent: leastPert},);

          await set(displayNameMatrixRef, { displayName });
      
      
          await set(photoURLMatrixRef, { photoURL: photo });
          await set(committeeAgendaRef, { committeeAgenda: Agendas });

      

        } 
        catch (error) {
          console.error("Error writing to real-time database:", error);
          throw error; 
        }
      }
      


      async function writeSetUpDataFirestore(uid, matrixSheetUrl, allotmentSheetUrl , chosenAllotmentEmailTemplate, chosenReAllotmentEmailTemplate, spreadsheetId, email, automationPreference) {
        try {
            // Set HTML ----> "user_html" 
            await setDoc(doc(allotrixDb, 'user_html', uid), {
                allotmentHTML: chosenAllotmentEmailTemplate,
                reAllotmentHTML: chosenReAllotmentEmailTemplate
            });
            
            // Update or set ----> "user_data"
            const userDataDocRef = doc(allotrixDb, 'user_data', uid);
            const userDataDocSnap = await getDoc(userDataDocRef);
    
            if (userDataDocSnap.exists()) {
                await updateDoc(userDataDocRef, {
                    spreadSheetLink: spreadsheetId,
                    matrixSpreadsheet: matrixSheetUrl,
                    allotmentMatrixSpreadsheet: allotmentSheetUrl,
                    allotmentEmail: email,
                    AllotmentEmailSubject: allotmentEmailSubject,
                    reAllotmentEmailSubject: reAllotmentEmailSubject,
                    automationPreference: automationPreference,
                });

            }
            else{
                return false
            }
    
        
        } catch (error) {
            console.error("Error writing data to Firestore:", error);
        }
    }

    return (
        <SetupContext.Provider value={{ 
            setup,
            sheetLinkStatus, setSheetLinkStatus, 
            currentStep, setCurrentStep, nextStep, prevStep, 
            committees, setCommittees, spreadsheet, setSpreadsheet, spreadsheetID, setSpreadsheetID,
            mostPert, setMostPert, modPert, setModPert, leastPert, setLeastPert, agendas, setAgendas,
            comSize, setComSize, countryData,  setCountryData,
            allotmentEmailSubject, setAllotmentEmailSubject, reAllotmentEmailSubject, setReAllotmentEmailSubject, email, setEmail,
            automationPreference, setautomationPreference, chosenAllotmentEmailTemplate, setChosenAllotmentEmailTemplate, chosenReAllotmentEmailTemplate, setChosenReAllotmentEmailTemplate,
            Authenticated, setAuthenticated,
            writeSetUpDataToRealDb, writeSetUpDataFirestore, matrixData

            

            }}>
            {children}
        </SetupContext.Provider>
    )
}

export default SetupState;

