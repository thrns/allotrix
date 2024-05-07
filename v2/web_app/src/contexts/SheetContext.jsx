import axios from 'axios';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { AppContext } from './AppContext';
import { MatrixContext } from './MatrixContext';


export const SheetContext = createContext();

const SheetState = ({ children }) => {
    const { allotrixUser } = useContext(AppContext);
    const { committeeMatrix } = useContext(MatrixContext);
const [allSheetsData, setAllSheetsData] = useState({})
const [matrixSheetsData, setMatrixSheetsData] = useState({})
const [allotmentMatrixSheetsData, setAllotmentMatrixSheetsData] = useState({})

    const [sheetData, setSheetData] = useState({ ogSheetSize: 1, dup_chkSheetSize: 1, waitlistSize: 1, committeeSizes: {} });
    useEffect(() => {
        let isMounted = true;

        if (allotrixUser) {
            fetchSheetData().then(() => {
                if (!isMounted) return;
            });
        }

        return () => {
            isMounted = false; // Cleanup flag
        };
    }, [allotrixUser, committeeMatrix]);

    const fetchSheetData = async () => {
        try {
            if (!allotrixUser) return;

            let ogSize = 0;
            let dupSize = 0;
            let waitlistSize = 0;
            let committeeSizes = {};

            const response = await axios.post(`${import.meta.env.VITE_BACKEND_APIS}/api/sheets/get-all-sheets`, {
                sheet: allotrixUser.spreadSheetLink
            });

            const allSheetsData = response.data
           
            

            //fetching user MUN Spreadsheet IDS
            for(const i of allSheetsData){
                if(i.range.toLowerCase().includes("og")){
                    ogSize = i.values.length;

                    setAllSheetsData({...allSheetsData, ogData: i.values});
                    
                                    
                }
                else if(i.range.toLowerCase().includes("dup_chk")){
                    dupSize = i.values.length;

                    setAllSheetsData({...allSheetsData, dupChkData: i.values});

                }
                else if(i.range.toLowerCase().includes("waitlist")){
                    waitlistSize = i.values.length;

                    setAllSheetsData({...allSheetsData, waitlistData: i.values});

                }
                else {
                    // Extract the committee name from the range
                    const match = i.range.match(/^'?(.*?)'?!/);
