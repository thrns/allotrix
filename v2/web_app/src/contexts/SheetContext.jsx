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
                    if (match) {
                        const committeeName = match[1];
                        const size = i.values ? i.values.length : 0;
                        committeeSizes[committeeName] = size;
                
                        setAllSheetsData(prevData => ({
                            ...prevData,
                            [committeeName]: i.values  // Spread and assign dynamically based on committeeName
                        }));
                    }
                }
                
            }


            const updatedSheetData = {
                ogSheetSize: ogSize,
                dup_chkSheetSize: dupSize,
                waitlistSize: waitlistSize,
                committeeSizes: committeeSizes
            };

            localStorage.setItem("sheetData", JSON.stringify(updatedSheetData));
            setSheetData(updatedSheetData);

        } catch (error) {
            console.error("Error fetching sheet data", error);
        }
    };

    const fetchSheetIds = async () => {
        try {
            const response = await axios.post(`${import.meta.env.VITE_BACKEND_APIS}/api/sheets/sheet-ids`, {
                sheet: allotrixUser?.spreadSheetLink
            }, {
                headers: {
                    "Content-Type": "application/json"
                }
            });

            const matrixResponse = await axios.post(`${import.meta.env.VITE_BACKEND_APIS}/api/matrix/getMatrixSheetIds`, {
                sheetLink: allotrixUser.matrixSpreadsheet
            },);

            const allotmentMatrixResponse = await axios.post(`${import.meta.env.VITE_BACKEND_APIS}/api/matrix/getMatrixSheetIds`, {
                sheetLink: allotrixUser.allotmentMatrixSpreadsheet
            });


            const matrixSheetsData = matrixResponse.data
            const allotmentMatrixSheetsData = allotmentMatrixResponse.data



            localStorage.setItem('sheetIds', JSON.stringify(response.data));
            localStorage.setItem("matrixSheetsData", JSON.stringify(matrixSheetsData));
            localStorage.setItem("allotmentMatrixSheetsData", JSON.stringify(allotmentMatrixSheetsData));

        } catch (error) {
            console.error("Error fetching sheet IDs", error);
        }
    };

    return (
        <SheetContext.Provider value={{ sheetData, setSheetData, fetchSheetData, fetchSheetIds, allSheetsData, setAllSheetsData }}>
            {children}
        </SheetContext.Provider>
    );
};

export default SheetState;
