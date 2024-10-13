import React, { useContext, useEffect, useState } from "react";
import { MdDashboard } from "react-icons/md";
import { FaTableCells } from "react-icons/fa6";
import { SiWorldhealthorganization } from "react-icons/si";
import { FaArrowRotateRight } from "react-icons/fa6";
import { FaGear } from "react-icons/fa6";
import { Link, useLocation } from "react-router-dom";
import { DashboardContext } from "../contexts/DashboardContext";
import { IoHammer } from "react-icons/io5";
import Popup from "reactjs-popup";
import { FaFileAlt, FaEdit } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Sidebar = ({ openSidebar, setOpenSidebar }) => {
  const location = useLocation();
  const setupPage = location.pathname.startsWith("/setup");
  const { alloting } = useContext(DashboardContext);
  const [checkAlloting, setCheckAlloting] = useState(true);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const checkAlloting = () => {
      if (alloting === true) {
        setCheckAlloting(false);
      } else {
        setCheckAlloting(true);
      }
    };

    checkAlloting();
  }, [alloting]);

  return (
    <nav
      className={`h-full bg-[#242529] ${setupPage && "cursor-not-allowed"} ${
        !checkAlloting && "cursor-not-allowed"
      } text-[white] ${
        openSidebar && !setupPage && checkAlloting
          ? "md:w-[240px] w-[70px]"
          : "w-[70px]"
      } px-3 z-20 flex flex-col font-allotrix-font-secondary transition-all duration-300 ease-in-out`}
    >
      <Link
        to={"/dashboard"}
        className={setupPage || !checkAlloting ? "pointer-events-none" : ""}
        onMouseEnter={() => setOpenSidebar(true)}
        onMouseLeave={() => setOpenSidebar(false)}
      >
        {openSidebar && !setupPage && checkAlloting ? (
          <>
            <img
              draggable={false}
              className="h-[50px] pt-3 px-3 hidden md:block"
              src="/allotrix-logo.png"
              alt="logo"
            />
            <img
              draggable={false}
              className="rounded-lg pt-2 md:hidden h-[50px] w-[50px]"
              src="/a-logo.svg"
              alt="logo"
            />
          </>
        ) : (
          <img
            draggable={false}
            className="rounded-lg pt-2 h-[50px] w-[50px]"
            src="/a-logo.svg"
            alt="logo"
          />
        )}
      </Link>
      <div
        className={`flex flex-col gap-3 my-8`}
        onMouseEnter={() => setOpenSidebar(true)}
        onMouseLeave={() => setOpenSidebar(false)}
      >
        <Link
          to={"/dashboard"}
          className={`${
            openSidebar && !setupPage && checkAlloting
              ? "md:text-2xl"
              : "text-3xl"
          } ${
            setupPage || !checkAlloting ? "pointer-events-none" : ""
          } rounded-lg bg-[#313236] p-2 flex gap-2 items-center hover:bg-[#AA362F]`}
        >
          <MdDashboard />
          <h5
            className={`text-lg ${
              openSidebar && !setupPage && checkAlloting
                ? "md:block hidden"
                : "hidden"
            } transition-all duration-300 ease-in-out whitespace-nowrap`}
          >
            Dashboard
          </h5>
        </Link>
        <hr
          className={`border border-[white] my-2 self-center ${
            openSidebar && !setupPage && checkAlloting ? "w-[93%]" : "w-full"
          }`}
        />
        <Link
          to={"/countrymatrix"}
          className={`${
            openSidebar && !setupPage && checkAlloting
              ? "md:text-2xl"
              : "text-3xl"
          } ${
            setupPage || !checkAlloting ? "pointer-events-none" : ""
          } rounded-lg bg-[#313236] p-2 flex gap-2 items-center hover:bg-[#AA362F]`}
        >
          <FaTableCells />
          <h5
            className={`text-lg ${
              openSidebar && !setupPage && checkAlloting
                ? "md:block hidden"
                : "hidden"
            } transition-all duration-300 ease-in-out whitespace-nowrap`}
          >
            Country Matrix
          </h5>
        </Link>
        <Link
          to={"/committee"}
          className={`${
            openSidebar && !setupPage && checkAlloting
              ? "md:text-2xl"
              : "text-3xl"
          } ${
            setupPage || !checkAlloting ? "pointer-events-none" : ""
          } rounded-lg bg-[#313236] p-2 flex gap-2 items-center hover:bg-[#AA362F]`}
        >
          <SiWorldhealthorganization />
          <h5
            className={`text-lg ${
              openSidebar && !setupPage && checkAlloting
                ? "md:block hidden"
                : "hidden"
            } transition-all duration-300 ease-in-out whitespace-nowrap`}
          >
            Committees
          </h5>
        </Link>
        <Link
          to={"/reallotment"}
          className={`${
            openSidebar && !setupPage && checkAlloting
              ? "md:text-2xl"
              : "text-3xl"
          } ${
            setupPage || !checkAlloting ? "pointer-events-none" : ""
          } rounded-lg bg-[#313236] p-2 flex gap-2 items-center hover:bg-[#AA362F]`}
        >
          <FaArrowRotateRight />
          <h5
            className={`text-lg ${
              openSidebar && !setupPage && checkAlloting
                ? "md:block hidden"
                : "hidden"
            } transition-all duration-300 ease-in-out whitespace-nowrap`}
          >
            Reallotment
          </h5>
        </Link>
        <button
          onClick={() => setIsPopupOpen(true)}
          className={`${
            openSidebar && !setupPage && checkAlloting
              ? "md:text-2xl"
              : "text-3xl"
          } ${
            setupPage || !checkAlloting ? "pointer-events-none" : ""
          } rounded-lg bg-[#313236] p-2 flex gap-2 items-center hover:bg-[#AA362F]`}
        >
          <IoHammer />
          <h5
            className={`text-lg ${
              openSidebar && !setupPage && checkAlloting
                ? "md:block hidden"
                : "hidden"
            } transition-all duration-300 ease-in-out whitespace-nowrap`}
          >
            Email Builder
          </h5>
        </button>
        <hr
          className={`border border-[white] self-center my-2 ${
            openSidebar && !setupPage && checkAlloting ? "w-[93%]" : "w-full"
          }`}
        />
        <Link
          to={"/settings"}
          className={`${
            openSidebar && !setupPage && checkAlloting
              ? "md:text-2xl"
              : "text-3xl"
          } ${
            setupPage || !checkAlloting ? "pointer-events-none" : ""
          } rounded-lg bg-[#313236] p-2 flex gap-2 items-center hover:bg-[#AA362F]`}
        >
          <FaGear />
          <h5
            className={`text-lg ${
              openSidebar && !setupPage && checkAlloting
                ? "md:block hidden"
                : "hidden"
            } transition-all duration-300 ease-in-out whitespace-nowrap`}
          >
            Settings
          </h5>
        </Link>
      </div>
      <Popup
        contentStyle={{ background: 'transparent', border: 'none', display:'flex', justifyContent: 'center', alignItems: 'center'}}
        open={isPopupOpen}
        onClose={() => setIsPopupOpen(false)}
      >
        <div className="modal-content bg-[#232323] text-[white] p-4 rounded-lg md:min-w-[600px] lg:w-[500px] flex flex-col border-2 border-allotrix-std">
          <h2 className="text-center font-bold text-2xl my-3">Email Builder</h2>
          <div className="flex gap-2 justify-center ">
            <div
              className="flex flex-col items-center justify-center cursor-pointer rounded-lg border-2 border-allotrix-std px-2 py-6  active:scale-95"
              onClick={() => {
                navigate("/emailbuilder");
                setIsPopupOpen(false);
              }}
            >
              <FaFileAlt className="text-4xl mb-2" />
              <span className="text-center">Create from scratch</span>
            </div>

            <div
              className="flex flex-col items-center rounded-lg cursor-pointer justify-center border-2 border-allotrix-std px-2 py-6 active:scale-95"
              onClick={() => {
                navigate("/emailtemplates");
                setIsPopupOpen(false);
              }}
            >
              <FaEdit className="text-4xl mb-2" />
              <span className="text-center">Edit a template</span>
            </div>
          </div>
          <button onClick={() => setIsPopupOpen(false)} className='bg-allotrix-std rounded-md px-6 py-2 mx-auto mt-6 w-[50%]'>
            Close
          </button>

        </div>
      </Popup>
    </nav>
  );
};

export default Sidebar;
