import React, { createContext, useContext, useState } from 'react';
import { LoaderContext } from './LoaderContext';
import axios from 'axios';
import { AppContext } from './AppContext';


export const VerifyAllotContext = createContext();

const VerifyAllotState = ({ children }) => {

    const { allotrixUser } = useContext(AppContext);
    const { setLoading } = useContext(LoaderContext);

    const [delegates, setDelegates] = useState([]);

    const fetchDelegatesForMailing = async (committeeName) => {
        setLoading(true);
        try {
            const response = await axios.post(`${import.meta.env.VITE_BACKEND_APIS}/api/sheets/get-all-sheets`, {
                sheet: allotrixUser.spreadSheetLink
            });
            const allSheetsData = response.data

            for(const i of allSheetsData){

                if(i.range.includes(committeeName)){
                    setDelegates(i.values.slice(1)); 
                }




            }
        } catch (error) {
            console.error("Error calling the API:", error);
        } finally {
            setLoading(false);
        }
    }

    return (
        <VerifyAllotContext.Provider value={{ delegates, setDelegates, fetchDelegatesForMailing }}>
            {children}
        </VerifyAllotContext.Provider>
    )
}

export default VerifyAllotState;