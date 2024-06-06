import { React, useContext, useEffect, useState, useRef } from "react";
import { NewCommitteeContext } from "../../contexts/NewCommitteeContext";
import { SetupContext } from "../../contexts/SetupContext";
import { AuthContext } from "../../contexts/AuthContext";
import Loader from "../Loader";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { AuditContext } from "../../contexts/AuditContext";
import { AppContext } from "../../contexts/AppContext";
import axios from "axios";
import ToastMessage from "../ToastMessage";
import { MatrixContext } from "../../contexts/MatrixContext";

const FinishingPage = () => {
  const navigate = useNavigate();
  const { setup, countryData, committees, setCommittees } =
    useContext(NewCommitteeContext);
  const { setCommitteeMatrix, committeeMatrix, fetchData } =
    useContext(MatrixContext);
  const { currentStep, setCurrentStep } = useContext(SetupContext);
  const { allotrixUser } = useContext(AppContext);
  const {fetchCommitteeMatrix} = useContext(MatrixContext)
  const UserData = useContext(AuthContext);
  const [uploading, setUploading] = useState(false);
  const { addLog } = useContext(AuditContext);
  const hasEffectRun = useRef(false);


  useEffect(() => {
    const finishSetup = async () => {
      setUploading(true);
      try {
        const user = UserData.user;
        const uid = user.uid;
        const setupData = {
          sheet: allotrixUser.spreadSheetLink,
          Committee: setup.committees, //Object.keys(countryData)[0],
        };
        
        try {
          const response = await axios.post(
            `${import.meta.env.VITE_BACKEND_APIS}/api/sheets/create-new-sheet`,
            setupData,
            {
              headers: {
                "Content-Type": "application/json",
              },
            }
          );
          localStorage.setItem("sheetIds", JSON.stringify(response.data));
        } catch (error) {
          console.error("Error calling the API:", error);
        }

        // Add extra committee to matrix and allotment sheets
        const addNewSheetResponse = await axios.post(
          `${import.meta.env.VITE_BACKEND_APIS}/api/matrix/addExtraCommittee`,
          {
            data: countryData,
            matrixSpreadsheetLink: allotrixUser.matrixSpreadsheet,
            allotmentSpreadsheetLink: allotrixUser.allotmentMatrixSpreadsheet,
          }
        );

        fetchCommitteeMatrix()


        addLog("Setup Completed");
        setCommittees([
          {
            name: "",
            delegation: "Single Delegation",
            members: "",
          },
        ]);

        toast.custom((t) => (
          <div
            className={`${
              t.visible ? "animate-enter" : "animate-leave"
            } bg-[black] w-[420px] px-4 py-2 border border-[green] rounded-md`}
          >
            <ToastMessage
              title={"Success!"}
              message={"New Committee(s) added successfully"}
              error={false}
            />
          </div>
        ));
      } catch (error) {
        // Add more detailed error logging
        console.error("Error details:", error.response?.data || error.message);
        toast.custom((t) => (
          <div
            className={`${
              t.visible ? "animate-enter" : "animate-leave"
            } bg-[black] w-[420px] px-4 py-2 border border-allotrix-std rounded-md`}
          >
            <ToastMessage
              title={"Oops!"}
              message={
                error.response?.data?.message || "Failed to add new committee(s)"
              }
              error={true}
            />
          </div>
        ));
      } finally {
        setUploading(false);
        setCurrentStep(0);
        navigate("/dashboard");
      }
    };

    if (!hasEffectRun.current) {
      finishSetup();
      hasEffectRun.current = true;
    }
  }, []);

  return <>{uploading && <Loader />}</>;
};

export default FinishingPage;
