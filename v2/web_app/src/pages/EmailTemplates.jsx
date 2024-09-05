import React, { useContext, useState } from "react";
import EmailTemplateCard from "../components/email-builder/EmailTemplateCard";
import { EmailBuilderContext } from "../contexts/EmailBuilder/EmailBuilderContext";

const EmailTemplates = () => {
  const { allotmentTemplates, reAllotmentTemplates } = useContext(EmailBuilderContext);
  const [currentMainFilter, setCurrentMainFilter] = useState("Allotment");
  const [selectedCategory, setSelectedCategory] = useState("Free");
  const subscription = "none";

  const templatesToShow =
    currentMainFilter.toLowerCase() === "allotment"
      ? allotmentTemplates
      : reAllotmentTemplates;

  const filteredTemplates =
    templatesToShow[selectedCategory.toLowerCase()] || [];




  return (
    <main className="bg-allotrix-setup font-allotrix-font min-h-[100vh] md:h-[100%] w-full text-[white] overflow-y-scroll">
      <section className="pt-20 pb-8 w-full md:h-full md:px-2 px-6 flex flex-col gap-2">
        <div className="flex justify-between items-center px-4 py-2 bg-allotrix-bg rounded-md">
          <h1>Choose a template</h1>
          <div className="flex gap-4 items-center">
            Filter:
            <div className="flex gap-4 items-center">
              <button
                onClick={() => setCurrentMainFilter("Allotment")}
                className={`${
                  currentMainFilter.toLowerCase() === "allotment"
                    ? "bg-allotrix-std"
                    : "bg-[#18191b]"
                } rounded-md px-4 py-1 w-auto`}
              >
                Allotment
              </button>
              <button
                onClick={() => setCurrentMainFilter("Re-Allotment")}
                className={`${
                  currentMainFilter.toLowerCase() === "re-allotment"
                    ? "bg-allotrix-std"
                    : "bg-[#18191b]"
                } rounded-md px-4 py-1 w-auto`}
