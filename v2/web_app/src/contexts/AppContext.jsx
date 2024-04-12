import React, { createContext, useContext, useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { doc, getDoc } from 'firebase/firestore';
import { allotrixDb } from '../utils/allotrixFirebase';
import { header } from '../utils/algorithm/algorithm';

export const AppContext = createContext();

const AppState = ({ children }) => {
    
    const { user, encryptLocalData, decryptLocalData } = useContext(AuthContext);

    const [allotrixUser, setAllotrixUser] = useState(() => {
        const cachedUser = localStorage.getItem('allotrixUser');
        const decryptedData = decryptLocalData(cachedUser);
        return cachedUser ? decryptedData : null;
    });
    
    const [head, setHead] = useState(null);
    const [noUserCount, setNoUserCount] = useState(0);

    useEffect(() => {
        if (user) {
            fetchUser();
        }
    }, [user]);

    useEffect(() => {
        if (allotrixUser) {
            const encryptedData = encryptLocalData(allotrixUser);
            localStorage.setItem('allotrixUser', encryptedData);
        }
    }, [allotrixUser]);

    const fetchUser = async () => {
        try {
            const userRef = doc(allotrixDb, "user_data", user.uid);
            const userSnapshot = await getDoc(userRef);

            if (userSnapshot.exists()) {
                const userData = {
                    uid: userSnapshot.id,
                    ...userSnapshot.data()
                };

                setAllotrixUser(userData);
                const encryptedData = encryptLocalData(allotrixUser);
                localStorage.setItem('allotrixUser', encryptedData);
            } else {
                console.log("No such document!");
            }
        } catch (error) {
            console.error("Error fetching user data:", error);
        }
    };

    useEffect(() => {
        if (allotrixUser) {
            const sheetID = allotrixUser?.spreadSheetLink;

            async function getHeader() {
                try {
                    const headerVar = await header(sheetID);
                    setHead(headerVar);
                } catch (error) {
                    console.error("Error getting header:", error);
                }
            }

            getHeader();
        }
    }, [allotrixUser]);

    return (
        <AppContext.Provider value={{ allotrixUser, head, setHead, noUserCount, setNoUserCount }}>
            {children}
        </AppContext.Provider>
    );
};

export default AppState;
