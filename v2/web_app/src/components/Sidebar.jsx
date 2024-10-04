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
