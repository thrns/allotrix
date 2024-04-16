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

    const addLog = async (title) => {
        const auditCollection = collection(doc(allotrixDb, "user_data", user.uid), "audit_log");
        await addDoc(auditCollection, {
            title,
            timestamp: serverTimestamp()
        });
        fetchLogs();
    };

    const formatTimestamp = (timestamp) => {
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        const month = months[timestamp.getMonth()];
        const day = timestamp.getDate().toString().padStart(2, '0');
        const year = timestamp.getFullYear();
        const hours = timestamp.getHours().toString().padStart(2, '0');
        const minutes = timestamp.getMinutes().toString().padStart(2, '0');
        const seconds = timestamp.getSeconds().toString().padStart(2, '0');
    
        return `${month} ${day} ${year} ${hours}:${minutes}:${seconds}`;
    };

    return (
        <AuditContext.Provider value={{ logs, addLog }}>
            {children}
        </AuditContext.Provider>
    );
};

export default AuditState;
