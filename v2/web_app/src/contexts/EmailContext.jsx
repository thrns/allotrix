import { doc, getDoc } from "firebase/firestore";
import React, { createContext, useContext, useEffect, useState } from "react";
import { allotrixDb } from "../utils/allotrixFirebase";
import { AuthContext } from "./AuthContext";
import axios from "axios";
import { AppContext } from "./AppContext";


export const EmailContext = createContext();

const EmailState = ({ children }) => {
  const { user } = useContext(AuthContext);
  const { allotrixUser } = useContext(AppContext);

  const [emailTemplate, setEmailTemplate] = useState(null);
  const [reAllotmentEmailTemplate, setReAllotmentEmailTemplate] =
    useState(null);
  const [automaticEmails, setAutomaticEmails] = useState(() => {
    const cached = localStorage.getItem("automaticEmails");
    return cached ? JSON.parse(cached) : false;
  });

  useEffect(() => {
    if (user) {
      fetchEmailTemplate();
    }
  }, [user]);

  const fetchEmailTemplate = async () => {
    try {
      const emailTempSnapshot = await getDoc(
        doc(allotrixDb, "user_html", user?.uid)
      );
      if (emailTempSnapshot.exists()) {
        setEmailTemplate(emailTempSnapshot.data().allotmentHTML);
        setReAllotmentEmailTemplate(emailTempSnapshot.data().reAllotmentHTML);
      }
    } catch (error) {
      console.error("Error fetching email template", error);
    }
  };

  const sendAllotmentEmail = async (
    name,
    committee,
    country,
    reason,
    email,
    reallotment
  ) => {
    try {
      if (emailTemplate) {
        await axios.post(
          `${import.meta.env.VITE_BACKEND_APIS}/api/emails/allotment`,
          {
            to: email,
            cc: allotrixUser.allotmentEmail,
            subject: reallotment
              ? allotrixUser.reAllotmentEmailSubject
              : allotrixUser.AllotmentEmailSubject,
            html: reallotment
              ? reAllotmentEmailTemplate
              .replace(/\$\(sheetid\)/gi, allotrixUser.spreadSheetLink)
                  .replace("$(name)", name)
                  .replace(/\$\(committee\)/gi, committee)
                  .replace(/\$\(country\)/gi, country)
                  .replace(/\$\(reason\)/gi, reason)
                    .replace(/\$\(emailid\)/gi, email)
                  .replace(
                    /\$\(spreadsheetId\)/gi,
                    allotrixUser.spreadSheetLink
                  )
              : emailTemplate
              .replace(/\$\(sheetid\)/gi, allotrixUser.spreadSheetLink)
                  .replace("$(name)", name)
                  .replace(/\$\(committee\)/gi, committee)
                  .replace(/\$\(reason\)/gi, reason)
                  .replace(/\$\(emailid\)/gi, email)
                  .replace(/\$\(country\)/gi, country)
                  .replace(
                    /\$\(spreadsheetId\)/gi,
                    allotrixUser.spreadSheetLink
                  ),
            attachments: [],
          },
          {
            headers: {
              "Content-Type": "application/json",
            },
          }
        );
      }
    } catch (error) {
      console.error("Error sending email", error);
    }
  };

  return (
    <EmailContext.Provider
      value={{
        emailTemplate,
        sendAllotmentEmail,
        automaticEmails,
        setAutomaticEmails,
      }}
    >
      {children}
    </EmailContext.Provider>
  );
};

export default EmailState;
