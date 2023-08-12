import {React, useContext, useEffect, useState} from 'react'
import { SetupContext } from '../../contexts/SetupContext';
import { AuthContext } from '../../contexts/AuthContext';
import Loader from '../Loader';
import { toast } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';


const FinishingPage = () => {

    const navigate = useNavigate()
    const { writeSetUpDataToRealDb, writeSetUpDataFirestore, spreadsheetID, email, emailSubject, chosenEmailTemplate, automationPreference} = useContext(SetupContext);
    const UserData = useContext(AuthContext);
    const [uploading, setUploading] = useState(false);

   


    useEffect(() => {
        const finishSetup = async () => {
            setUploading(true);
            try {

                const user = UserData.user
                const uid  = user.uid
                const displayName = user.displayName;
