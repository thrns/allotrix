import { React, useContext, useEffect, useState, useRef } from 'react'
import { SetupContext } from '../../contexts/SetupContext';
import { AuthContext } from '../../contexts/AuthContext';
import { toast } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { AuditContext } from '../../contexts/AuditContext';
import axios from 'axios';
import { FaCheck } from 'react-icons/fa';
import ToastMessage from '../ToastMessage';



const FinishingPage = () => {

    const navigate = useNavigate();
    const { writeSetUpDataToRealDb, writeSetUpDataFirestore, countryData, spreadsheetID, email, chosenAllotmentEmailTemplate, chosenReAllotmentEmailTemplate, automationPreference, setup } = useContext(SetupContext);
    const UserData = useContext(AuthContext);
    const [uploading, setUploading] = useState(false);
    const { addLog } = useContext(AuditContext);
    const hasEffectRun = useRef(false); 

    const [step, setStep] = useState(0);

    useEffect(() => {
        const timers = [
            setTimeout(() => setStep(1), 1500),
            setTimeout(() => setStep(2), 3500),
            setTimeout(() => setStep(3), 6000)
        ];

        return () => {
            timers.forEach(clearTimeout);
        };
    }, []);

    useEffect(() => {
        const finishSetup = async () => {
            setUploading(true);
            try {
                const user = UserData.user;
                const uid = user.uid;
                const displayName = user.name;
                const photo = user.photo;
                    
                const setupData = {
                    sheet: setup.sheet,
                    Committee: setup.committees
                };
                try {
                    const response = await axios.post(
                        `${import.meta.env.VITE_BACKEND_APIS}/api/sheets/create-pages`,
                        setupData,
                        {
                            headers: {
                                'Content-Type': 'application/json'
                            }
                        }
                    );
                    console.log(response.data)
                    //localStorage.setItem('sheetIds', JSON.stringify(response.data[0].data));

                } catch (error) {
                    console.error("Error calling the API:", error);
                }


                const matrixResponse = await axios.post(`${import.meta.env.VITE_BACKEND_APIS}/api/matrix/createMatrixSheets`, {
                    data: countryData,
                    name: displayName,
                  });

                  const matrixSheetUrl = matrixResponse.data.matrixSheetUrl
                  const allotmentSheetUrl = matrixResponse.data.allotmentSheetUrl

