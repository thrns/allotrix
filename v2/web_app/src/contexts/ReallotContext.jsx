import React, { createContext, useContext, useState } from 'react';
import { LoaderContext } from './LoaderContext';
import axios from 'axios';
import { AppContext } from './AppContext';
import { SheetContext } from './SheetContext';


export const ReallotContext = createContext();

const ReallotState = ({ children }) => {

    const { allotrixUser } = useContext(AppContext);
    const { setLoading } = useContext(LoaderContext);
    const {allSheetsData} = useContext(SheetContext)

    const [delegates, setDelegates] = useState([]);

    const fetchDelegatesForReallotment = async (committeeName) => {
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

            console.log(allSheetsData)
        } catch (error) {
            console.error("Error calling the API:", error);
        } finally {
            setLoading(false);
        }
    }

    return (
        <ReallotContext.Provider value={{ delegates, setDelegates, fetchDelegatesForReallotment }}>
            {children}
        </ReallotContext.Provider>
    )
}

export default ReallotState;