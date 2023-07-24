import React, { useContext, useEffect, useState } from "react";
import { FaBell } from "react-icons/fa";
import { IoHelpCircle } from "react-icons/io5";
import Popup from "reactjs-popup";
import { AuthContext } from "../contexts/AuthContext";
import { useLocation } from "react-router-dom";

const Navbar = ({ openSidebar }) => {

  const { user, handleSignOut } = useContext(AuthContext);
  const [pageName, setPageName] = useState("Dashboard");
  const location = useLocation();

  useEffect(() => {
    setPageName(getPageName(location.pathname));
  }, [location]);

  const getPageName = (path) => {
    const routes = [
      { path: /^\/setup$/, name: "Setup" },
      { path: /^\/dashboard$/, name: "Dashboardd" },
      { path: /^\/committee$/, name: "Committee" },
      { path: /^\/addnewcommittee$/, name: "Committee" },
