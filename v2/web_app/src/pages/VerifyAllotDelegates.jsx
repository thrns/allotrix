import React, { useContext, useEffect, useRef, useState } from 'react';
import Delegates from '../components/verify-allotments/Delegates';
import SearchBar from '../components/SearchBar';
import { useNavigate, useParams } from 'react-router-dom';
import { AppContext } from '../contexts/AppContext';
import { LoaderContext } from '../contexts/LoaderContext';
import { AuthContext } from '../contexts/AuthContext';
import { CheckMatrix } from '../utils/CheckMatrix';
import { VerifyAllotContext } from '../contexts/VerifyAllotContext';
import Popup from 'reactjs-popup';
import Confirmation from '../components/Confirmation';
import { EmailContext } from '../contexts/EmailContext';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import ToastMessage from '../components/ToastMessage';


const VerifyAllotDelegates = ({ openSidebar, setOpenSidebar }) => {

    const { allotrixUser } = useContext(AppContext);
    const { delegates, fetchDelegatesForMailing } = useContext(VerifyAllotContext);
    const { loading } = useContext(LoaderContext);
    const { user } = useContext(AuthContext);
    const { sendAllotmentEmail } = useContext(EmailContext);

    const params = useParams();
    const { committeeName } = params;

    const [searchTerm, setSearchTerm] = useState(null);
    const [emailStatuses, setEmailStatuses] = useState([]);

    const closeRef = useRef(null);
    const navigate = useNavigate();

    useEffect(() => {
        const checkUserMatrix = async () => {
            if(user) {
                const res = await CheckMatrix(user);
                if (res === false) {
                    navigate("/setup");
                } 
            }
        }

        checkUserMatrix();
    }, []);

    useEffect(() => {
        if (allotrixUser && committeeName) {
            fetchDelegatesForMailing(committeeName);
        }
    }, [allotrixUser, committeeName]);

    useEffect(() => {
        setOpenSidebar(true);
    }, [openSidebar]);

    useEffect(() => {
        setEmailStatuses(delegates.map(delegate => ({
            id: delegate[0],
            status: 'Not Sent'
        })));
    }, [delegates]);

    const filteredDelegates = searchTerm 
    ? delegates.filter(delegate => 
        delegate[0].toLowerCase().includes(searchTerm.toLowerCase()) ||
        delegate[1].toLowerCase().includes(searchTerm.toLowerCase()) ||
        delegate[5].toLowerCase().includes(searchTerm.toLowerCase())
      )
    : delegates;

    const sendManualAllotmentEmails = async () => {
        try {
            closeRef.current.click();

            if (committeeName.toLowerCase().includes('double')) {

                for (const [index, delegate] of delegates.entries()) {


{/*name, committee, country, reason, email, reallotment */}
                    if (delegate[11] !== "Sent") {
                        await sendAllotmentEmail(`${delegate[0]} and ${delegate[1]}`, delegate[7], delegate[8], delegate[10], [delegate[2], delegate[3]], false);
                        setEmailStatuses(prevStatuses =>
                            prevStatuses.map(status =>
                                status.id === delegate[0] ? { ...status, status: 'Sent' } : status
                            )
                        );
                        await axios.post(`${import.meta.env.VITE_BACKEND_APIS}/api/sheets/update-sheet`, {
                            sheet: allotrixUser.spreadSheetLink,
                            comName: committeeName,
                            comIndex: index + 2,
                            comData: [...delegate, new Date().toISOString(), "Sent"]
                        });
                    } 
                }
            } else {
                for (const [index, delegate] of delegates.entries()) {
                    if (delegate[8] !== "Sent") {

{/*name, committee, country, reason, email, reallotment */}

                        await sendAllotmentEmail(delegate[0], delegate[4], delegate[5],delegate[7], delegate[1], false);
                        setEmailStatuses(prevStatuses =>
                            prevStatuses.map(status =>
