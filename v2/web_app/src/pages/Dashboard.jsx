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
          </article>
          <article className="relative py-4 px-3 rounded-xl bg-[#232323] border-[3px] flex flex-col justify-between border-[#EF4036] md:w-[25%]">
            <aside className="h-16 w-16">
              <img
                draggable={false}
                className="max-h-full max-w-full"
                src="/allotedParticipants.svg"
                alt="people"
              />
            </aside>
            <h5 className="text-[16px]">Alloted Participants</h5>
            <h4 className="text-[#6D6969] text-[20px]">
              {storedData?.dup_chkSheetSize - 1}
            </h4>
            <a href={`https://docs.google.com/spreadsheets/d/${allotrixUser.spreadSheetLink}/edit?gid=${sheetIds?.DUP_CHK}#${sheetIds?.DUP_CHK}`} target="blank" className="text-[20px] absolute top-3 right-3">
              <RiShareBoxLine />
            </a>
          </article>
          <article className="relative py-4 px-3 rounded-xl bg-[#232323] border-[3px] flex flex-col justify-between border-[#EF4036] md:w-[25%]">
            <aside className="h-16 w-16">
              <img
                draggable={false}
                className="max-h-full max-w-full"
                src="/waitListed.svg"
                alt="people"
              />
            </aside>
            <h5 className="text-[16px]">Waitlisted</h5>
            <h4 className="text-[#6D6969] text-[20px]">
              {storedData?.waitlistSize - 1}
            </h4>
            <a href={`https://docs.google.com/spreadsheets/d/${allotrixUser.spreadSheetLink}/edit?gid=${sheetIds?.WAITLIST}#${sheetIds?.WAITLIST}`} target="blank" className="text-[20px] absolute top-3 right-3">
              <RiShareBoxLine />
            </a>
          </article>
          <article className="relative py-4 px-3 rounded-xl bg-[#232323] border-[3px] flex flex-col justify-between border-[#EF4036] md:w-[25%]">
            <aside className="h-16 w-16">
              <img
                draggable={false}
                className="max-h-full max-w-full"
                src="/Committee logo.svg"
                alt="people"
              />
            </aside>
            <h5 className="text-[16px]">Committees</h5>
            <h4 className="text-[#6D6969] text-[20px]">
              {Object.keys(storedData.committeeSizes).length} 
            </h4>
            <a href={`https://docs.google.com/spreadsheets/d/${allotrixUser.spreadSheetLink}/edit?gid=${sheetIds?.["OG"]}#${sheetIds?.["OG"]}`} target="blank" className="text-[20px] absolute top-3 right-3">
              <RiShareBoxLine />
            </a>
          </article>
        </div>
        <div className="w-full gap-2 flex flex-col md:flex-row h-auto">
          <article className="p-4 rounded-xl bg-[#0B0B0B] max-h-full md:h-[unset] border-[3px] border-[white] md:w-[50%]">
            <aside className="flex items-center justify-between">
              <h5 className="text-[20px]">Console</h5>
              <button onClick={() => setConsoleData([])} className="flex items-center gap-2 text-[#686565] border-2 border-[#686565] rounded-lg text-sm px-2 py-1">
                <FaArrowRotateRight />
                Refresh
              </button>
            </aside>
            <div ref={scrollRef} className="overflow-y-scroll max-h-60 my-4 flex flex-col gap-2">
              {consoleData.map((data, index) => (
                <p key={index} className="m-0 flex items-center gap-2">
                  &gt;&gt;&gt; {data}
                </p>
              ))}
            </div>
          </article>
          <article className="px-4 relative py-2 rounded-xl bg-[#000] border-[3px] border-[white] md:w-[50%] flex flex-col gap-4 md:gap-[unset] items-center justify-between">
            <div className={`py-1  ${alloting ? 'flex': 'hidden'} absolute right-5 top-4 flex items-center gap-3 px-4 border border-[green] animate-bg rounded-md`}>
              <div className="h-4 w-4 rounded-full bg-allotrix-std" />
              <p>
                Automating
              </p>
            </div>
            <aside className="flex flex-col items-center my-5">
              {/* <img
                draggable={false}
                className={`h-16 w-16 ${alloting && 'animate-[spin_5s_linear_infinite]'}`}
                src="/Automate Logo.svg"
                alt="logo"
              /> */}
            <video
            id="cubeVideo"
                draggable={false}
                className={`h-24 w-24 '}`}
                src= {cubeAnimation !== "" ? cubeAnimation : "/HAPPY.webm" }
                alt="logo"
                loop
                muted
                autoPlay
              />
              <h3 className="text-3xl font-extrabold">Automate</h3>
            </aside>
            <button
        onClick={toggleAlloting}
        disabled={isButtonDisabled}
        className="border-2 border-[#EF4036] rounded-lg px-10 py-3 text-lg"
      >
        {buttonText}
      </button>
            <div className="flex items-center justify-between w-full mt-6">
              <button className={`flex items-center gap-2 ${automaticEmails && 'bg-allotrix-std border-none text-[white]'} text-[#686565] border-2 border-[#686565] rounded-lg text-sm px-2 py-1`}>
                Email Automation: { automaticEmails ? <>On</> : <>Off</> }
              </button>
              <a href="mailto:allotrixapp@gmail.com" className="flex items-center gap-2 text-[#686565] border-2 border-[#686565] rounded-lg text-sm px-2 py-1">
                Report
                <RiShareBoxLine />
              </a>
            </div>
          </article>
        </div>
        <div className="w-full flex flex-col md:flex-row gap-2 h-[25%]">
          <article className="p-4 rounded-xl bg-[#232323] border-[3px] border-[#EF4036] md:w-[28%] min-w-[244px] flex flex-col items-start justify-center">
            <h5 className="text-[20px]">Audit Log</h5>
            {
              allotrixUser.subscription === "Standard" ? (
                <Popup overlayStyle={{background: 'rgba(0, 0, 0, .5)'}} trigger={
                  <button className="border-2 border-[#EF4036] rounded-lg px-10 py-3 self-center mt-5 text-lg">
                    View
                  </button>
                } modal nested>
                  {
                    close => (
                      <BuyHigherPlan title={"Upgrade your plan to access Audit Log"} onNo={() => close()} />
                    )
                  }
                </Popup>
              ) : (
                alloting ? (
                  <button className="border-2 cursor-not-allowed border-[#EF4036] rounded-lg px-10 py-3 self-center mt-5 text-lg">
                    View
                  </button>
                ) : (
                  <Link
                    to={"/audit-log"}
                    className="border-2 border-[#EF4036] rounded-lg px-10 py-3 self-center mt-5 text-lg"
                  >
                    View
                  </Link>
                )
              )
            }
          </article>
          <article className="p-4 rounded-xl bg-[#232323] border-[3px] border-[#EF4036] md:w-[28%] min-w-[244px] flex flex-col items-start justify-center">
            <h5 className="text-[20px]">Waitlist</h5>
            {
              alloting ? (
                <button className="border-2 cursor-not-allowed border-[#EF4036] rounded-lg px-10 py-3 self-center mt-5 text-lg">
                  View
                </button>
              ) : (
                <Link
                  to={"/waitlist"}
                  className="border-2 border-[#EF4036] rounded-lg px-10 py-3 self-center mt-5 text-lg"
                >
                  View
                </Link>
              )
            }
          </article>
          <article className="py-4 px-3 rounded-xl bg-[#232323] border-[3px] border-[#EF4036] md:w-[44%] min-w-[382px] flex flex-col items-start justify-center">
            <h5 className="text-[20px]">Manual Emailer</h5>
            {
              alloting && automaticEmails ? (
                <button className="border-2 cursor-not-allowed border-[#EF4036] rounded-lg px-10 py-3 self-center mt-5 text-lg">
                  View
                </button>
              ) : (
                <Link to={'/verify-allotments'} className="border-2 border-[#EF4036] rounded-lg px-10 py-3 self-center mt-5 text-lg">
                  View
                </Link>
              )
            }
          </article>
        </div>
      </section>
    </main>
  );
};

export default Dashboard;
