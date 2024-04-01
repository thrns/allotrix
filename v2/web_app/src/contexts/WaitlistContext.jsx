import React, { createContext, useContext, useEffect, useState } from 'react';
import { AppContext } from './AppContext';
import axios from 'axios';
import { LoaderContext } from './LoaderContext';


export const WaitlistContext = createContext();

const WaitlistState = ({ children }) => {

    const { allotrixUser } = useContext(AppContext);
    const { setLoading } = useContext(LoaderContext);

    const [waitlisted, setWaitlisted] = useState([]);

    const fetchWaitlistedDelegates = async () => {
        try {
            setLoading(true);
            const response = await axios.post(`${import.meta.env.VITE_BACKEND_APIS}/api/sheets/get-all-sheets`, {
                sheet: allotrixUser.spreadSheetLink
            });
            const allSheetsData = response.data

            for(const i of allSheetsData){

                if(i.range.includes("WAITLIST")){
                    setWaitlisted(i.values.slice(1));

                }




            }
        } catch (error) {
            console.error("Error fetching waitlisted delegates", error);
        } finally {
            setLoading(false);
        }
    }

    return (
        <WaitlistContext.Provider value={{ waitlisted, setWaitlisted, fetchWaitlistedDelegates }}>
            {children}
        </WaitlistContext.Provider>
    )
}

export default WaitlistState;
