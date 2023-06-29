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
      { path: /^\/countrymatrix$/, name: "Country Matrix" },
      { path: /^\/countrymatrix\/([^/]+)$/, name: `Country Matrix: <strong>${decodeURIComponent(path.split('/').pop()).toUpperCase()}</strong>` },
      { path: /^\/reallotment$/, name: "Reallotment" },
      { path: /^\/reallotment\/([^/]+)$/, name: `Reallotment: <strong>${decodeURIComponent(path.split('/').pop()).toUpperCase()}</strong>` }
    ];

    const match = routes.find(route => route.path.test(path));
    return match && match.name;
  };

  return (
    <header className={`w-full flex bg-[#242529] min-w-[750px] py-3 justify-between items-center pr-9 ${openSidebar ? 'pl-64' : 'pl-24'} font-allotrix-font-secondary text-allotrix-text fixed top-0 z-10 transition-all duration-300 ease-out`}>
      <h4 className="text-xl" dangerouslySetInnerHTML={{ __html: pageName }}></h4>
      <aside className="flex gap-4 items-center">
        <button className="text-2xl">
          <FaBell />
        </button>
        <button className="text-3xl pr-3 border-r border-r-[gray]">
          <IoHelpCircle />
        </button>
        <Popup
          trigger={
            <button className="rounded-full border border-allotrix-std h-[35px] w-[35px]">
              <img className="rounded-full" src={user?.photoURL} alt="AV" />
            </button>
          }
        >
          {(close) => (
            <aside className="rounded-md bg-[#161616] w-[100px] text-allotrix-text border border-solid border-allotrix-std flex flex-col items-center p-2 gap-2">
              <p className="font-allotrix-font-secondary">
                {user?.displayName}
              </p>
              <button
                onClick={handleSignOut}
                className="bg-allotrix-std hover:bg-[#161616] border-allotrix-std border transition-all delay-75 ease-out border-solid w-full text-[white] rounded-md py-[5px]"
              >
                Log Out
              </button>
            </aside>
          )}
        </Popup>
      </aside>
    </header>
  );
};

export default Navbar;
