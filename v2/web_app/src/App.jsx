import React, { useEffect, useState } from "react";
import {
  Routes,
  Route,
  useLocation,
  BrowserRouter as Router,
} from "react-router-dom";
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
import Audit from "./pages/Audit";
import AuditState from "./contexts/AuditContext";
import AppState from "./contexts/AppContext";
import ReallotState from "./contexts/ReallotContext";
import Settings from "./pages/Settings";
import SheetState from "./contexts/SheetContext";
import Waitlist from "./pages/Waitlist";
import WaitlistState from "./contexts/WaitlistContext";
import DashboardState from "./contexts/DashboardContext";
import StyleState from "./contexts/EmailBuilder/StyleContext";
import EmailState from "./contexts/EmailContext";
import VerifyAllots from "./pages/VerifyAllots";
import VerifyAllotState from "./contexts/VerifyAllotContext";
import VerifyAllotDelegates from "./pages/VerifyAllotDelegates";
import Preloader from "./components/Preloader";
import EmailBuilder from "./pages/EmailBuilder";
import EmailTemplates from "./pages/EmailTemplates";
import UtilsState from "./contexts/EmailBuilder/UtilsContext";
import EmailBuilderState from "./contexts/EmailBuilder/EmailBuilderContext";
// import EmailBuilderBackup from "./pages/EmailBuilder";

const App = () => {
  return (
    <Router>
      <LoaderState>
        <AuthState>
          <AppState>
            <AuditState>
              <MatrixState>
                <SheetState>
                  <ReallotState>
                    <SetupState>
                      <NewCommitteeState>
                        <ReallotState>
                          <WaitlistState>
                            <EmailState>
                              <DashboardState>
                                <VerifyAllotState>
                                  <EmailBuilderState>
                                    <UtilsState>
                                      <StyleState>
                                        <MainApp />
                                      </StyleState>
                                    </UtilsState>
                                  </EmailBuilderState>
                                </VerifyAllotState>
                              </DashboardState>
                            </EmailState>
                          </WaitlistState>
                        </ReallotState>
                      </NewCommitteeState>
                    </SetupState>
                  </ReallotState>
                </SheetState>
              </MatrixState>
            </AuditState>
          </AppState>
        </AuthState>
      </LoaderState>
    </Router>
  );
};

const MainApp = () => {
  const location = useLocation();
  const isLoginPage = location.pathname.startsWith("/login");

  const [openSidebar, setOpenSidebar] = useState(false);
  const [preload, setPreload] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setPreload(false);
    }, 2500);
  }, []);
