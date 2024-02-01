import React, { useState } from "react";
import { Routes, Route, useLocation, HashRouter as Router } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Setup from "./pages/Setup";
import Remember from "./pages/Remember";
import Navbar from "./components/Navbar";
import { Toaster } from "react-hot-toast";
import SetupState from "./contexts/SetupContext";
import AuthState from "./contexts/AuthContext";
import LoaderState from "./contexts/LoaderContext";
import Committee from "./pages/Committee";
import MatrixState from "./contexts/MatrixContext";
import CommitteeMatrix from "./pages/CommitteeMatrix";
import CountryMatrix from "./pages/CountryMatrix";
import Sidebar from "./components/Sidebar";
import AddNewCommittee from "./pages/AddNewCommittee";
import NewCommitteeState from "./contexts/NewCommitteeContext";
import Reallotment from "./pages/Reallotment";
import ReallotDelegates from "./pages/ReallotDelegates";

const App = () => {
  return (
    <Router>
      <LoaderState>
        <AuthState>
          <SetupState>
            <MatrixState>
              <NewCommitteeState>
                <MainApp/>
              </NewCommitteeState>
            </MatrixState>
          </SetupState>
        </AuthState>
      </LoaderState>
    </Router>
  );
}

const MainApp = () => {

  const location = useLocation();
  const isLoginPage = location.pathname.startsWith("/login");

  const [openSidebar, setOpenSidebar] = useState(false);

  return (
    <>
      {!isLoginPage && <Navbar openSidebar={openSidebar} />}
      <main className="flex h-screen">
        {!isLoginPage && <Sidebar openSidebar={openSidebar} setOpenSidebar={setOpenSidebar} />}
        <div className="flex flex-col flex-1">
          <Routes>
            <Route path="/" element={<Remember />} />
            <Route path="/login" element={<Login />} />
            <Route path="/setup" element={<Setup />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path='/committee' element={<Committee openSidebar={openSidebar} setOpenSidebar={setOpenSidebar} />} />
            <Route path='/countrymatrix' element={<CommitteeMatrix openSidebar={openSidebar} setOpenSidebar={setOpenSidebar} />} />
            <Route path='/countrymatrix/:committee' element={<CountryMatrix openSidebar={openSidebar} setOpenSidebar={setOpenSidebar} />} />
            <Route path="/addnewcommittee" element={<AddNewCommittee />} />
            <Route path='/reallotment' element={<Reallotment />} /> 
            <Route path="/reallotment/:committeeName" element={<ReallotDelegates />} />
          </Routes>
        </div>
      </main>
      <Toaster position="bottom-right" reverseOrder={false} />
    </>
  );
};

export default App;