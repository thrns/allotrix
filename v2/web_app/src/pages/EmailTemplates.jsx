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
              >
                Re-Allotment
              </button>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="bg-[#18191b] text-white rounded-sm px-2 py-1 w-auto"
              >
                <option value="Free">Free</option>
                <option value="Standard">Standard</option>
                <option value="Premium">Premium</option>
              </select>
            </div>
          </div>
        </div>

        <aside className="flex flex-wrap gap-2 justify-start">

          {filteredTemplates.length === 0 ? (
            <p className="self-center">No templates found</p>
          ) : (
            templatesToShow[selectedCategory.toLowerCase()]?.map((templates) =>

              Object.values(templates)?.map((template, index) => (
                <>
                  <EmailTemplateCard
                    key={`${index}`}
                    htmlContent={template}
                    subscription={selectedCategory.toLowerCase()}
                    mySubscription={subscription}
                  />
                </>
              ))
            )
          )}
        </aside>
      </section>
    </main>
  );
};

export default EmailTemplates;
{
  /*  */
}
