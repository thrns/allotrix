import React, { useState, createContext, useEffect, useContext } from "react";
import { ref, update } from "firebase/database";
import { allotrixRealDb } from "../utils/allotrixFirebase";
import { AuthContext } from "./AuthContext";

export const NewCommitteeContext = createContext();

const NewCommitteeState = ({ children }) => {
  const { decryptLocalData } = useContext(AuthContext);
  const [spreadsheetID, setSpreadsheetID] = useState(null);

  const allotrixUser = decryptLocalData(localStorage.getItem("allotrixUser"));

  const [committees, setCommittees] = useState([
    {
      name: "",
      delegation: "Single Delegation",
      members: "",
    },
  ]);

  const [comSize, setComSize] = useState({});
  const [countryData, setCountryData] = useState([]);

  const [setup, setSetup] = useState({
    sheet: spreadsheetID,
    committees: committees,
    countryData: countryData,
    countryDataSize: comSize,
  });


  // Update -> committees change
  useEffect(() => {
    const updatedCommittees = committees.map((committee) => {
      if (committee.delegation.toLowerCase().includes("double delegation")) {
        if (!committee.name.toLowerCase().includes("double delegation")) {
          return {
            ...committee,
            name: `${committee.name} - Double Delegation`,
          };
        }
      } else {
        // Ensure no extra text is added for single delegation
        return {
          ...committee,
          name: committee.name.replace(" - Double Delegation", ""),
        };
      }
      return committee;
    });

    setSetup((prevSetup) => ({
      ...prevSetup,
      committees: updatedCommittees,
    }));
  }, [committees]);

  // Update -> matrix changes
  useEffect(() => {
    setSetup((prevSetup) => ({
      ...prevSetup,
      countryData: countryData,
    }));
  }, [countryData]);

  // Update -> matrix changes (size)
  useEffect(() => {
    setSetup((prevSetup) => ({
      ...prevSetup,
      countryDataSize: comSize,
    }));
  }, [comSize]);

  // Validate Firebase data before pushing it
  function validateMatrixData(matrixData) {
    if (!matrixData || typeof matrixData !== "object") return false;

    for (let committee in matrixData) {
      if (
        !matrixData[committee] ||
        typeof matrixData[committee] !== "object"
      ) {
        return false;
      }

      for (let pertinency in matrixData[committee]) {
        if (!Array.isArray(matrixData[committee][pertinency])) {
          return false;
        }
      }
    }
    return true;
  }

  // Push data to Firebase
  async function writeSetUpDataToRealDb(UID) {
    try {
      let MatrixData = countryData;
      let DupMatrix = {};

      for (let committee in MatrixData) {
        if (!DupMatrix.hasOwnProperty(committee)) {
          DupMatrix[committee] = {};
        }
        for (let pertinency in MatrixData[committee]) {
          if (!DupMatrix[committee].hasOwnProperty(pertinency)) {
            DupMatrix[committee][pertinency] = [];
          }
          for (let country of MatrixData[committee][pertinency]) {
            if (!DupMatrix[committee][pertinency].includes(country)) {
              DupMatrix[committee][pertinency].push(country);
            }
          }
        }
      }

      MatrixData = DupMatrix;

      // Remove duplicates and conflicting countries between pertinencies
      for (let committee in MatrixData) {
        const mostPertinent = MatrixData[committee]["mostPertinent"] || [];
        const moderatelyPertinent =
          MatrixData[committee]["moderatelyPertinent"] || [];
        const leastPertinent = MatrixData[committee]["leastPertinent"] || [];

        MatrixData[committee]["moderatelyPertinent"] = moderatelyPertinent.filter(
          (country) => !mostPertinent.includes(country)
        );

        MatrixData[committee]["leastPertinent"] = leastPertinent.filter(
          (country) => !moderatelyPertinent.includes(country)
        );
      }

      // Validate before pushing to Firebase
      if (validateMatrixData(MatrixData)) {
        const allotmentMatrixRef = ref(
          allotrixRealDb,
          `matrixData/${UID}/allotmentMatrix`
        );
        const originalMatrixRef = ref(
          allotrixRealDb,
          `matrixData/${UID}/originalMatrix`
        );

        await update(allotmentMatrixRef, MatrixData);
        await update(originalMatrixRef, MatrixData);
      } else {
        console.error("Invalid matrix data structure.");
      }
    } catch (error) {
      console.error("Error writing to real-time database:", error);
      throw error;
    }
  }

  return (
    <NewCommitteeContext.Provider
      value={{
        committees,
        setCommittees,
        comSize,
        countryData,
        setComSize,
        setCountryData,
        setup,
        setSetup,
        writeSetUpDataToRealDb,
      }}
    >
      {children}
    </NewCommitteeContext.Provider>
  );
};

export default NewCommitteeState;
