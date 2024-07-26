import React, { useState, useContext } from "react";
import { AiOutlineLock } from "react-icons/ai";
import Popup from "reactjs-popup";
import "reactjs-popup/dist/index.css";
import { useNavigate } from "react-router-dom";
import { EmailBuilderContext } from "../../contexts/EmailBuilder/EmailBuilderContext";

const EmailTemplateCard = ({ htmlContent, subscription, mySubscription }) => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const {editTemplate, setEditTemplate  } = useContext(EmailBuilderContext);


  const canAccess = (mySub, requiredSub) => {
    const levels = ["free", "standard", "premium"];
    return levels.indexOf(mySub) >= levels.indexOf(requiredSub);
  };

  const handlePreviewClick = () => {
    setOpen(true);
  };

  return (
    <div className="relative flex flex-col w-72 h-96 bg-white shadow-lg rounded-lg overflow-hidden transform transition-transform duration-300 hover:scale-105 hover:border-2 hover:border-allotrix-std">
      <div
        className="w-full h-full overflow-hidden flex justify-center"
        dangerouslySetInnerHTML={{ __html: htmlContent }}
      ></div>

      <div className="absolute inset-0 bg-[black] bg-opacity-50 opacity-0 hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-4">
        {!canAccess(mySubscription, subscription) ? (
          <AiOutlineLock className="text-white text-4xl" />
        ) : (
          <>
            <button
              className="bg-allotrix-bg text-[white] px-4 py-2 rounded-md"
              onClick={handlePreviewClick}
            >
              Preview
            </button>
            <button
              className="bg-allotrix-std text-[white] px-4 py-2 rounded-md"
              onClick={() => {
                setEditTemplate(htmlContent);
                navigate("/emailbuilder");
              }}
            >
              Edit
            </button>
          </>
        )}
      </div>

      <Popup
        contentStyle={{ background: 'transparent', border: 'none', display:'flex', justifyContent: 'center', alignItems: 'center'}}
        open={open}
        closeOnDocumentClick
        onClose={() => setOpen(false)}
        overlayStyle={{ background: "rgba(0, 0, 0, .5)" }}
        modal
        nested
      >
        {(close) => (
          <div className="min-w-[740px] max-h-[550px] font-allotrix-font bg-[#232323] text-[white] rounded-lg border-[1px] border-solid border-allotrix-std p-4 overflow-y-auto">
            <h2 className="text-center font-bold text-2xl my-3">
              Preview Email Template
            </h2>
            <section className="flex flex-col w-full justify-center align-center gap-2 p-4 text-[#fff]">
              <iframe
                srcDoc={htmlContent}
                title="Email Template Preview"
                className="min-h-[25em] h-fit w-full bg-allotrix-bg"
              />
            </section>
            <aside className="flex w-[90%] gap-4 items-center px-3">
              <button
                onClick={() => setOpen(false)}
                className="bg-allotrix-std w-[50%] rounded-lg px-8 py-2 my-5"
              >
                Close
              </button>
            </aside>
          </div>
        )}
      </Popup>
    </div>
  );
};

export default EmailTemplateCard;
