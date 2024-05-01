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
