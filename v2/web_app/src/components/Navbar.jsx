import React, { useContext, useEffect, useState } from "react";
import { FaBell } from "react-icons/fa";
import { IoHelpCircle } from "react-icons/io5";
import Popup from "reactjs-popup";
import { AuthContext } from "../contexts/AuthContext";
import { useLocation } from "react-router-dom";
import { DashboardContext } from "../contexts/DashboardContext";
import NetworkSignal from "./NetworkSignal";

const Navbar = ({ openSidebar }) => {

  const { user, handleSignOut } = useContext(AuthContext);
  const [pageName, setPageName] = useState("Dashboard");
  const location = useLocation();
  const setupPage = location.pathname.startsWith('/setup');
  const { alloting } = useContext(DashboardContext);
  const [checkAlloting, setCheckAlloting] = useState(true);

  useEffect(() => {
    const checkAlloting = () => {
        if(alloting===true) {
          setCheckAlloting(false);
        } else {
          setCheckAlloting(true);
        }
    }

    checkAlloting();
  }, [alloting]);

  useEffect(() => {
    setPageName(getPageName(location.pathname));
  }, [location]);

  const getPageName = (path) => {
    const routes = [
      { path: /^\/setup$/, name: "Setup" },
      { path: /^\/dashboard$/, name: "Dashboard" },
      { path: /^\/emailbuilder$/, name: "Email Builder (Beta)" },

      { path: /^\/audit-log$/, name: "Dashboard" },
      { path: /^\/committee$/, name: "Committee" },
      { path: /^\/addnewcommittee$/, name: "Committee" },
      { path: /^\/countrymatrix$/, name: "Country Matrix" },
      { path: /^\/countrymatrix\/([^/]+)$/, name: `Country Matrix: <strong>${decodeURIComponent(path.split('/').pop()).toUpperCase()}</strong>` },
      { path: /^\/reallotment$/, name: "Reallotment" },
      { path: /^\/reallotment\/([^/]+)$/, name: `Reallotment: <strong>${decodeURIComponent(path.split('/').pop()).toUpperCase()}</strong>` },
      { path: /^\/settings$/, name: "Settings" },
      { path: /^\/waitlist$/, name: "Waitlist" },
