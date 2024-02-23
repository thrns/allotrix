import React, { createContext, useContext, useEffect, useState } from "react";
import { get_new_rows } from "../utils/algorithm/spreadsheet/spreadsheet";
import { algorithm, row_finder, output_maker } from "../utils/algorithm/algorithm";
import { AppContext } from "./AppContext";
import { MatrixContext } from "./MatrixContext";
import axios from "axios";
import { EmailContext } from "./EmailContext";
import { AuthContext } from "./AuthContext";


export const DashboardContext = createContext();

const DashboardState = ({ children }) => {
  const { head } = useContext(AppContext);
  const { deleteCountryAllotment } = useContext(MatrixContext);
  const { sendAllotmentEmail, automaticEmails } = useContext(EmailContext);
  const { decryptLocalData } = useContext(AuthContext);

  const [alloting, setAlloting] = useState(false);
  const [consoleData, setConsoleData] = useState([]);
  const [cubeAnimation, setCubeAnimation] = useState("/HAPPY.webm");

  const userData = decryptLocalData(localStorage.getItem("user"));
  const allotrixUser = decryptLocalData(localStorage.getItem("allotrixUser"));
  const storedData = JSON.parse(localStorage.getItem("sheetData"));

  const sheetID = allotrixUser?.spreadSheetLink;
  const algo_type = allotrixUser?.automationPreference;

  let processing = false;
  let count = 0;

  const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  useEffect(() => {
    localStorage.setItem("alloting", false);
  }, []);

  //========functions======

  const checkUsers = async () => {
    const isAlloting = localStorage.getItem("alloting");

    if (isAlloting === "false") {
      return;
    }

    setCubeAnimation("/FIND.webm");

    try {
      const new_rows = await get_new_rows(sheetID);
      if (new_rows.length !== 0) {
        const db_data = await row_finder(userData, sheetID); // looking for new rows

        const data = db_data[1]; // normalized data
        const all_data = db_data[2];

        // Checking and converting non-array values in the allotment matrix to arrays
        const allotmentMatrix = all_data["allotmentMatrix"];
        for (const com in allotmentMatrix) {
          for (const pert in allotmentMatrix[com]) {
            if (!Array.isArray(allotmentMatrix[com][pert])) {
              const countries = Object.values(allotmentMatrix[com][pert]);
              allotmentMatrix[com][pert] = countries;
            }
          }
        }

        processing = true;

        await startAllotment(new_rows, data, all_data, algo_type);
        setCubeAnimation("/THINK.webm");

      } else {
        count += 1;
        setConsoleData((prevData) => [
          ...prevData,
          `Checking for new registrations: ${count}`,
        ]);
        setCubeAnimation("/FIND.webm");

        if (count >= 10) {
          setAlloting(false);
          localStorage.setItem("alloting", false);
          setConsoleData((prevData) => [...prevData, "NO NEW USERS FOUND"]);
          setCubeAnimation("/HAPPY.webm");
          count = 0;
          return;
        }
      }
    } catch (error) {
      count += 1;
      console.error("Error checking users:", error);
      setConsoleData((prevData) => [
        ...prevData,
        `Checking for new registrations: ${count}`,
      ]);
      setCubeAnimation("/FIND.webm");

      if (count >= 10) {
        setAlloting(false);
        localStorage.setItem("alloting", false);
        setConsoleData((prevData) => [...prevData, "NO NEW USERS FOUND"]);
        setCubeAnimation("/HAPPY.webm");
        count = 0;
        return;
      }
    }
  };
  useEffect(() => {

    const checkVideoStatus = () => {
      const video = document.getElementById('cubeVideo');
      
      if (video) {
        if (video.paused || video.readyState < 3) {
          setCubeAnimation("/HAPPY.webm");
        }
      } 
    };


    const onError = (event) => {
      setCubeAnimation("/HAPPY.webm"); 
    };

    const video = document.getElementById('cubeVideo');
    if (video) {
      video.addEventListener('error', onError);
    }

    // Check the video status every second
    const intervalId = setInterval(() => {
      checkVideoStatus();
    }, 1000);

    return () => {
      clearInterval(intervalId);
      if (video) {
        video.removeEventListener('error', onError);
      }
    };
  }, [cubeAnimation]);





  async function startAllotment(new_rows, data, all_data, algo_type) {
    try {
      if (alloting && processing) {
        for (let i = 0; i < new_rows.length; i++) {
          await delay(1000);
          setCubeAnimation("/HMMM.webm");

          // Function to get the latest values of alloting and processing
          const shouldContinue = localStorage.getItem("alloting");

          if (shouldContinue === "false") {
            setCubeAnimation("/HAPPY.webm");
            return;
          }
          let allotment = await algorithm(
            new_rows[i],
            head,
            data,
            algo_type,
            all_data
          );

          for (const j in data) {
