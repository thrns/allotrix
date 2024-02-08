import { addDoc, collection, doc, getDocs, query, orderBy, serverTimestamp } from 'firebase/firestore';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { allotrixDb } from '../utils/allotrixFirebase';
import { AuthContext } from './AuthContext';

export const AuditContext = createContext();

const AuditState = ({ children }) => {
    const [logs, setLogs] = useState([]);
    const { user } = useContext(AuthContext);

    useEffect(() => {
        if (user) {
            fetchLogs();
        }
    }, [user]);

    const fetchLogs = async () => {
        const auditQuery = query(
            collection(doc(allotrixDb, "user_data", user.uid), "audit_log"),
            orderBy("timestamp", "desc")
        );
        const auditSnapshot = await getDocs(auditQuery);
        const logsData = auditSnapshot.docs.map((doc) => ({
            ...doc.data(),
            timestamp: formatTimestamp(doc.data().timestamp.toDate())
        }));
        setLogs(logsData);
    };

