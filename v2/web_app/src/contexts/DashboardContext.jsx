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
            //index is a string
            if (
              data[j][0].toLowerCase() === allotment[0][0].toLowerCase() &&
              data[j][1].toLowerCase() === allotment[0][1].toLowerCase() &&
              data[j][2].toLowerCase() === allotment[0][2].toLowerCase()
            ) {
              //finding the index of allotement
              //resetting normalized data
              const d1 = data.slice(0, Number(j));
              const d2 = data.slice(Number(j) + 1, data.length);
              data = d1.concat(d2);

              //resetting all_data
              let countries = all_data["allotmentMatrix"][allotment[0][0]][allotment[0][1]];
              if (countries.length !== 1) {
                const index = countries.indexOf(allotment[0][2]);
                const c1 = countries.slice(0, index);
                const c2 = countries.slice(index + 1, countries.length);
                countries = c1.concat(c2);
                all_data["allotmentMatrix"][allotment[0][0]][allotment[0][1]] = countries;
              } else {
                delete all_data["allotmentMatrix"][allotment[0][0]][allotment[0][1]];
              }

              break;
            }
          }
          const out = await output_maker(new_rows[i], head, allotment);
          

          await delay(2000);

          // Check if alloting is still true before updating sheets
          const isAlloting = localStorage.getItem("alloting");

          if (isAlloting === "false") {
            return;
          }

          // Add to dup sheet
          await axios
            .post(`${import.meta.env.VITE_BACKEND_APIS}/api/sheets/update-sheet`, {
              sheet: sheetID,
              comName: "DUP_CHK",
              comIndex: storedData.dup_chkSheetSize + 1,
              comData: new_rows[i],
            })
            .then((response) => {
              console.log("pasting to dup_chk")
              if (storedData.dup_chkSheetSize) {
                storedData.dup_chkSheetSize += 1;
                console.log("pasted to dup_chk")
                console.log("response", response)

              }
            })
            .catch((error) => {
              console.error("Error posting to DUP_CHK sheet:", error);
            });

          // Add to com sheet
          const checkComName = out[1].toLowerCase() === "waitlist" ? "WAITLIST" : out[1];
          console.log("out[0]", out[0])
          
          if (checkComName === "WAITLIST") {
            setCubeAnimation("/ANGRY.webm");
          } else {
            setCubeAnimation("/YAY.webm");
          }

          await axios
            .post(`${import.meta.env.VITE_BACKEND_APIS}/api/sheets/update-sheet`, {
              sheet: sheetID,
              comName: checkComName,
              comIndex:
                checkComName === "WAITLIST"
                  ? storedData.waitlistSize + 1
                  : storedData.committeeSizes[out[1]] + 1,
              comData:
                automaticEmails && checkComName !== "WAITLIST"
                  ? [...out[0], new Date().toISOString(), "Sent"]
                  : [...out[0]]
            })
            .then(async (response) => {
              if (out[1].toLowerCase() !== "waitlist") {
                await deleteCountryAllotment(
                  out[1],
                  out[0][out[0].length - 2],
                  out[0][out[0].length - 3]
                );

                console.log(
                  "Country Deleted:",
                  out[1],
                  out[0][out[0].length - 2],
                  out[0][out[0].length - 3]
                );
              }

              if (out[1].toLowerCase() !== "waitlist") {
                storedData.committeeSizes[out[1]] += 1;
                localStorage.setItem("sheetData", JSON.stringify(storedData));
                if (automaticEmails) {
                  await sendAllotmentEmail(
                    out[0][0],
                    out[1],
                    out[0][5],
                    out[0][7],
                    out[0][1],
                    false
                  );
                }

                setConsoleData((prevData) => [
                  ...prevData,
                  <div key={prevData.length} className={`bg-[#11320b] text-[white] w-full py-1 px-2`}>
                    {out[0][0]} got allotted to {out[0][out[0].length - 3]} in {out[1]}
                  </div>,
                ]);
              } else {
                storedData.waitlistSize += 1;
                localStorage.setItem("sheetData", JSON.stringify(storedData));

                setConsoleData((prevData) => [
                  ...prevData,
                  <div key={prevData.length} className={`bg-[#481310] w-full py-1 px-2 text-[white]`}>
                    {out[0][0]} got Waitlisted :(
                  </div>,
                ]);
              }
              new_rows[i].splice(1);
            })
            .catch((error) => {
              console.error("Error posting to committee sheet:", error);
            });
        }
      }
    } catch (error) {
      processing = false;
      setCubeAnimation("/SAD.webm");
      console.error("Error during allotment:", error);
    } finally {
      if (alloting) {
        processing = false;
        setCubeAnimation("/SAD.webm");
      }
    }
  }

  return (
    <DashboardContext.Provider
      value={{
        cubeAnimation,
        setCubeAnimation,
        checkUsers,
        startAllotment,
        alloting,
        processing,
        alloting,
        setAlloting,
        consoleData,
        setConsoleData,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
};

export default DashboardState;
