import React, { useContext, useEffect, useState } from 'react';
import Popup from 'reactjs-popup';
import { AuthContext } from '../../contexts/AuthContext';
import { doc, getDoc } from 'firebase/firestore';
import { allotrixDb } from '../../utils/allotrixFirebase';

const CurrentEmailTemp = ({ reallotment }) => {

    const { user } = useContext(AuthContext);

    const [emailTemp, setEmailTemp] = useState("");

    useEffect(() => {
        if(user) {
            fetchEmailTemplate();
        }
    }, [user])

    const fetchEmailTemplate = async () => {
        try {
            const emailTempSnapshot = await getDoc(doc(allotrixDb, "user_html", user?.uid));
            if(emailTempSnapshot.exists()) {
                if(reallotment) {
                    setEmailTemp(emailTempSnapshot.data().reAllotmentHTML);
                } else {
                    setEmailTemp(emailTempSnapshot.data().allotmentHTML);
                }
            }
        } catch (error) {
            console.error('Error fetching email template', error);
        }
    }
