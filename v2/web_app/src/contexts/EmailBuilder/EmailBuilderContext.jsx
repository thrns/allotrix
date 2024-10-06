import React, { createContext, useState, useEffect } from "react";
import { allotrixDb } from "../../utils/allotrixFirebase";
import { collection, getDocs } from "firebase/firestore";

export const EmailBuilderContext = createContext();

const EmailBuilderState = ({ children }) => {
  const [allotmentTemplates, setAllotmentTemplates] = useState({});
  const [reAllotmentTemplates, setReAllotmentTemplates] = useState({});
  const [editTemplate, setEditTemplate] = useState("");

  const templateTypes = [
    "allotment-email-templates",
    "re-allotment-email-templates",
  ];
  const categories = ["free", "standard", "premium"];

  const fetchTemplates = async () => {
    const templatesData = {};

    try {
      for (const templateType of templateTypes) {
        templatesData[templateType] = {}; // Initialize the object for each template type
        for (const category of categories) {
          const templatesCollectionRef = collection(
            allotrixDb,
            "email_templates",
            templateType,
            category
          );
          const templatesSnapshot = await getDocs(templatesCollectionRef);

          templatesData[templateType][category] = templatesSnapshot.docs.map(
            (doc) => ({
              ...doc.data(),
            })
          );
        }
      }
      setAllotmentTemplates(templatesData["allotment-email-templates"]);
      setReAllotmentTemplates(templatesData["re-allotment-email-templates"]);
    } catch (error) {
      console.error("Error fetching templates:", error);
    }
  };

  useEffect(() => {
    fetchTemplates();
  }, []);

  return (
    <EmailBuilderContext.Provider
      value={{
        allotmentTemplates,
        reAllotmentTemplates,
        fetchTemplates,
        editTemplate,
        setEditTemplate,
      }}
    >
      {children}
    </EmailBuilderContext.Provider>
  );
};

export default EmailBuilderState;
