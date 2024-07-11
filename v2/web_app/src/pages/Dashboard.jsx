import React, { useContext, useEffect, useRef, useState} from "react";
import { FaArrowRotateRight } from "react-icons/fa6";
import { RiShareBoxLine } from "react-icons/ri";
import { Link, useNavigate } from "react-router-dom";
import { DashboardContext } from "../contexts/DashboardContext";
import { SheetContext } from "../contexts/SheetContext";
import { AppContext } from "../contexts/AppContext";
import { EmailContext } from "../contexts/EmailContext";
import { CheckMatrix } from "../utils/CheckMatrix";
import { AuthContext } from "../contexts/AuthContext";
import { MatrixContext } from "../contexts/MatrixContext";
import BuyHigherPlan from "../components/BuyHigherPlan";
import Popup from "reactjs-popup";

const Dashboard = () => {
  const {
    checkUsers,
    alloting,
    setAlloting,
    processing,
    consoleData,
    setConsoleData,
    cubeAnimation,
    setCubeAnimation
  } = useContext(DashboardContext);
  const { committeeMatrix } = useContext(MatrixContext);
  const { allotrixUser } = useContext(AppContext);
  const { fetchSheetData, fetchSheetIds } = useContext(SheetContext);
  const { automaticEmails } = useContext(EmailContext);
  const { user } = useContext(AuthContext);

  const scrollRef = useRef(null);

  const storedData = JSON.parse(localStorage.getItem("sheetData"));
  const sheetIds = JSON.parse(localStorage.getItem("sheetIds"));

  const [isButtonDisabled, setIsButtonDisabled] = useState(false);
  const [buttonText, setButtonText] = useState("Start Automation");

  const navigate = useNavigate();

  useEffect(() => {
    const checkUserMatrix = async () => {
      if(user) {
        const res = await CheckMatrix(user);
        if (res === false) {
          navigate("/setup");
        } 
      }
    }

    checkUserMatrix();


   
  }, []);

  

  const toggleAlloting = async () => {
    // Toggle state in React state
    setAlloting(!alloting);

    const currentAlloting = localStorage.getItem("alloting");
    const currentAllotingBool = currentAlloting === "true";
    const updatedAlloting = !currentAllotingBool;

    localStorage.setItem("alloting", updatedAlloting);

    setConsoleData(prevData => [
      ...prevData,
      <div key={prevData.length} className={`${updatedAlloting ? 'bg-[#11320b]' : 'bg-[#481310]'} w-full py-1 px-2`}>
        Algorithm {updatedAlloting ? <>Started</> : <>Stopped</>}
      </div>,
    ]);
    setCubeAnimation("/HAPPY.webm");

    // Play audio based on the updated state
    if (updatedAlloting) {
      const pauseAudio = new Audio("/pause.mp3");
      pauseAudio.play();

    } else {
      const unpauseAudio = new Audio("/unpause.mp3");
      unpauseAudio.play();

    }

    if (!updatedAlloting) {
      setIsButtonDisabled(true);
      setButtonText("Stopping...");

      setTimeout(() => {
        setIsButtonDisabled(false);
        setButtonText("Start Automation");
      }, 2000);
    } else {
      setButtonText("Stop Automation");
    }
  };


let isMounted = true;

useEffect(()=>{

  async function fetch(){
    await fetchSheetData();
    await fetchSheetIds();
    console.log("fetched!")
  }

  if(isMounted) {
    fetch()
    setCubeAnimation("/HAPPY.webm")
  }

  return () => {
    isMounted = false; 
  };
}, []);



  useEffect(() => {
    let isMounted = true;
    


    async function functionCaller() {
      if (!isMounted) return;



      if (alloting) {
        if (!processing) {
          await checkUsers();
        }

        if (alloting) {
          // Use a short delay to allow state updates and avoid immediate recursion
          setTimeout(functionCaller, 1000);
        }
      }
    }

    if (alloting) {
      functionCaller();
    } else {
    }

    return () => {
      isMounted = false; // Cleanup flag
    };
  }, [alloting]);


//=====SCROLLING USEEEFFECT=====//
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [consoleData]);


  return (
    <main className="bg-allotrix-setup font-allotrix-font min-h-[100vh] md:h-[100%] w-full text-[white] overflow-y-scroll">
      <section className="pt-20 pb-8 w-full md:h-full md:px-8 px-3 flex flex-col gap-2">
        <div className="w-full flex flex-col md:flex-row gap-2 h-[25%]">
          <article className="relative py-4 px-3 rounded-xl bg-[#232323] border-[3px] flex flex-col justify-between border-[#EF4036] md:w-[25%]">
            <aside className="h-16 w-16">
              <img
                draggable={false}
                className="max-h-full max-w-full"
                src="/Group 56.svg"
                alt="people"
              />
            </aside>
            <h5 className="text-[16px]">Total Participants</h5>
            <h4 className="text-[#6D6969] text-[20px]">
              {storedData?.ogSheetSize - 1}
            </h4>
            <a href={`https://docs.google.com/spreadsheets/d/${allotrixUser.spreadSheetLink}/edit?gid=${sheetIds?.OG}#${sheetIds?.OG}`} target="blank" className="text-[20px] absolute top-3 right-3">
              <RiShareBoxLine />
            </a>
