import React, { createContext, useContext, useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import { AuditContext } from "./AuditContext";
import { toast } from "react-hot-toast";
import axios from "axios";
import { AppContext } from "./AppContext";
import ToastMessage from "../components/ToastMessage";

export const MatrixContext = createContext();

const MatrixState = ({ children }) => {
  const { user } = useContext(AuthContext);
  const { addLog } = useContext(AuditContext);
  const { allotrixUser } = useContext(AppContext);
  const sheetIds = JSON.parse(localStorage.getItem("sheetIds"));
  const matrixSheetsData = JSON.parse(localStorage.getItem("matrixSheetsData"));
  const allotmentMatrixSheetsData = JSON.parse(
    localStorage.getItem("allotmentMatrixSheetsData")
  );

  const [committeeMatrix, setCommitteeMatrix] = useState([]);
  const [allotmentMatrix, setAllotmentMatrix] = useState([]);

  useEffect(() => {
    if (user) {
      fetchCommitteeMatrix();
      fetchAllotmentMatrix();
    }
  }, [user]);

  // Fetch Committee Matrix
  const fetchCommitteeMatrix = async () => {
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_BACKEND_APIS}/api/matrix/readMatrixSheet`,
        {
          sheetLink: allotrixUser.matrixSpreadsheet, // Matrix spreadsheet link
        }
      );
      const dataArray = response.data || [];
      setCommitteeMatrix(dataArray); // Update committee matrix state
      console.log("Committee Matrix data", dataArray);
    } catch (error) {
      console.error("Error fetching committee matrix:", error);
      setCommitteeMatrix([]); // Clear state on error
    }
  };

  // Fetch Allotment Matrix
  const fetchAllotmentMatrix = async () => {
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_BACKEND_APIS}/api/matrix/readMatrixSheet`,
        {
          sheetLink: allotrixUser.allotmentMatrixSpreadsheet, // Allotment spreadsheet link
        }
      );
      const dataArray = response.data;
      setAllotmentMatrix(dataArray); // Update allotment matrix state
    } catch (error) {
      console.error("Error fetching allotment matrix:", error);
      setAllotmentMatrix([]); // Clear state on error
    }
  };

  // Delete Committee
  const deleteCommittee = async (committeeName) => {
    try {
      await axios.post(
        `${import.meta.env.VITE_BACKEND_APIS}/api/matrix/deleteCommittee`,
        {
          sheetLink: allotrixUser.matrixSpreadsheet, // Matrix
          sheetId: matrixSheetsData[committeeName], // Sheet ID of the committee
        }
      );

      await axios.post(
        `${import.meta.env.VITE_BACKEND_APIS}/api/matrix/deleteCommittee`,
        {
          sheetLink: allotrixUser.allotmentMatrixSpreadsheet, //allotment spreadsheet link
          sheetId: allotmentMatrixSheetsData[committeeName], // Sheet ID of the committee
        }
      );
      console.log(allotrixUser.spreadSheetLink)
      await axios.post(
        `${import.meta.env.VITE_BACKEND_APIS}/api/sheets/delete-sheet`,
        {
          sheet: allotrixUser.spreadSheetLink, //user's MUN  spreadsheet link
          sheetId: sheetIds[committeeName], // Sheet ID of the committee
        }
      );

      console.log(committeeMatrix);
      setCommitteeMatrix((prev) => {
        const updatedMatrix = { ...prev }; // Make a copy of the previous state (committeeMatrix)
        delete updatedMatrix[committeeName]; // Remove the committee by deleting the key
        return updatedMatrix; // Return the updated object
      });
      toast.custom((t) => (
        <div
          className={`${
            t.visible ? "animate-enter" : "animate-leave"
          } bg-[black] w-[420px] px-4 py-2 border border-[green] rounded-md`}
        >
          <ToastMessage
            title={"Success!"}
            message={`Deleted ${committeeName} committee successfully`}
            error={false}
          />
        </div>
      ));
      addLog(`Deleted ${committeeName} committee`);
    } catch (error) {
      console.error("Error deleting committee:", error);
      toast.custom((t) => (
        <div
          className={`${
            t.visible ? "animate-enter" : "animate-leave"
          } bg-[black] w-[420px] px-4 py-2 border border-allotrix-std rounded-md`}
        >
          <ToastMessage
            title={"Oops!"}
            message={`Failed to delete committee`}
            error={true}
          />
        </div>
      ));
    }
  };

  // Delete Countries from Committee
  const deleteCountries = async (committeeName, countries) => {
    try {
      await axios.post(
        `${import.meta.env.VITE_BACKEND_APIS}/api/matrix/deleteMatrixCountries`,
        {
          sheetLink: allotrixUser.matrixSpreadsheet, // Matrix spreadsheet link
          committeeName, // Committee name
          countries, // List of countries to delete
          sheetId: matrixSheetsData[committeeName]  // List of countries to delete

        }
      );

      await axios.post(
        `${import.meta.env.VITE_BACKEND_APIS}/api/matrix/deleteMatrixCountries`,
        {
          sheetLink: allotrixUser.allotmentMatrixSpreadsheet, // allotmentmatrix spreadsheet link
          committeeName: committeeName, // Committee name
          countries: countries,
          sheetId: allotmentMatrixSheetsData[committeeName]  // List of countries to delete
        }
      );

      setCommitteeMatrix((prev) => {
        const updatedCommittees = Object.entries(prev).map(([key, committee]) => {
          if (key === committeeName) {
            return [
              key,
              {
                ...committee,
                leastPertinent: committee.leastPertinent.filter(
                  (country) => !countries.includes(country)
                ),
                moderatelyPertinent: committee.moderatelyPertinent.filter(
                  (country) => !countries.includes(country)
                ),
                mostPertinent: committee.mostPertinent.filter(
                  (country) => !countries.includes(country)
                ),
              },
            ];
          }
          return [key, committee];
        });
      
        // Convert back to an object
        return Object.fromEntries(updatedCommittees);
      });
      
      toast.custom((t) => (
        <div
          className={`${
            t.visible ? "animate-enter" : "animate-leave"
          } bg-[black] w-[420px] px-4 py-2 border border-[green] rounded-md`}
        >
          <ToastMessage
            title={"Success!"}
            message={`Deleted countries from ${committeeName} committee successfully`}
            error={false}
          />
        </div>
      ));
      addLog(`Deleted countries from ${committeeName} committee`);
    } catch (error) {
      console.error("Error deleting countries:", error);
      toast.custom((t) => (
        <div
          className={`${
            t.visible ? "animate-enter" : "animate-leave"
          } bg-[black] w-[420px] px-4 py-2 border border-allotrix-std rounded-md`}
        >
          <ToastMessage
            title={"Oops!"}
            message={`Failed to delete countries`}
            error={true}
          />
        </div>
      ));
    }
  };

  // Add Countries to Committee
  const addCountries = async (
    committeeName,
    mostPertinentArray,
    moderatelyPertinentArray,
    leastPertinentArray
  ) => {
    try {
      await axios.post(
        `${import.meta.env.VITE_BACKEND_APIS}/api/matrix/addNewMatrixCountries`,
        {
          sheetLink: allotrixUser.matrixSpreadsheet, // Matrix spreadsheet link
          committeeName,
          mostPertinent: mostPertinentArray,
          moderatelyPertinent: moderatelyPertinentArray,
          leastPertinent: leastPertinentArray,
          sheetId: matrixSheetsData[committeeName]
        }
      );

      await axios.post(
        `${import.meta.env.VITE_BACKEND_APIS}/api/matrix/addNewMatrixCountries`,
        {
          sheetLink: allotrixUser.allotmentMatrixSpreadsheet, // allotment spreadsheet link
          committeeName,
          mostPertinent: mostPertinentArray,
          moderatelyPertinent: moderatelyPertinentArray,
          leastPertinent: leastPertinentArray,
          sheetId: allotmentMatrixSheetsData[committeeName]
        }
      );

      setCommitteeMatrix((prevCommitteeMatrix) => {
        // Create a copy of the previous committee matrix
        const updatedMatrix = { ...prevCommitteeMatrix };
      
        // Find the committee by its name and update it
        if (updatedMatrix[committeeName]) {
          updatedMatrix[committeeName] = {
            ...updatedMatrix[committeeName],
            leastPertinent: [
              ...new Set([
                ...(updatedMatrix[committeeName].leastPertinent || []),
                ...leastPertinentArray,
              ]),
            ],
            moderatelyPertinent: [
              ...new Set([
                ...(updatedMatrix[committeeName].moderatelyPertinent || []),
                ...moderatelyPertinentArray,
              ]),
            ],
            mostPertinent: [
              ...new Set([
                ...(updatedMatrix[committeeName].mostPertinent || []),
                ...mostPertinentArray,
              ]),
            ],
          };
        }
      
        return updatedMatrix;
      });
      
      toast.custom((t) => (
        <div
          className={`${
            t.visible ? "animate-enter" : "animate-leave"
          } bg-[black] w-[420px] px-4 py-2 border border-[green] rounded-md`}
        >
          <ToastMessage
            title={"Success!"}
            message={`Added countries to ${committeeName} committee successfully.`}
            error={false}
          />
        </div>
      ));
      addLog(`Added countries to ${committeeName} committee`);
    } catch (error) {
      console.error("Error adding countries:", error);
      toast.custom((t) => (
        <div
          className={`${
            t.visible ? "animate-enter" : "animate-leave"
          } bg-[black] w-[420px] px-4 py-2 border border-allotrix-std rounded-md`}
        >
          <ToastMessage
            title={"Oops!"}
            message={`Failed to add countries.`}
            error={true}
          />
        </div>
      ));
    }
  };

  // Delete specific country from allotment matrix
  const deleteCountryAllotment = async (committee, pertinency, country) => {
    try {
      await axios.post(
        `${
          import.meta.env.VITE_BACKEND_APIS
        }/api/matrix/deleteCountryAllotment`,
        {
          sheetLink: allotrixUser.allotmentMatrixSpreadsheet, // Allotment spreadsheet link
          committee,
          pertinency,
          country,
        }
      );
      // Handle state update here if necessary
    } catch (error) {
      console.error(
        `Error deleting country from ${committee}/${pertinency}:`,
        error
      );
    }
  };

  // Add specific country to allotment matrix
  const addCountryAllotment = async (committeeName, pertinency, country) => {
    try {
      await axios.post(
        `${import.meta.env.VITE_BACKEND_APIS}/api/matrix/addCountryAllotment`,
        {
          sheetLink: allotrixUser.allotmentMatrixSpreadsheet, // Allotment spreadsheet link
          committeeName,
          pertinency,
          country,
        }
      );
      // Handle state update here if necessary
    } catch (error) {
      console.error(
        `Error adding country to ${committeeName}/${pertinency}:`,
        error
      );
    }
  };

  return (
    <MatrixContext.Provider
      value={{
        committeeMatrix,
        allotmentMatrix,
        deleteCommittee,
        deleteCountries,
        addCountries,
        fetchCommitteeMatrix,
        fetchAllotmentMatrix,
        addCountryAllotment,
        deleteCountryAllotment,
      }}
    >
      {children}
    </MatrixContext.Provider>
  );
};

export default MatrixState;
