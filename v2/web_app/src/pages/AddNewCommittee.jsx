import React, { useContext, useEffect } from "react";
import { SetupContext } from "../contexts/SetupContext";
import { Link, useNavigate } from "react-router-dom";
import DeclareCommittee from "../components/new-committee/DeclareCommittee";
import InputType from "../components/new-committee/InputType";
import ManualInput from "../components/new-committee/ManualInput";
import FinishingPage from "../components/new-committee/FinishingPage";

import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { AuthContext } from "../contexts/AuthContext";
import { CheckMatrix } from "../utils/CheckMatrix";

const AddNewCommittee = () => {

  const components = [
    <DeclareCommittee />,
    <InputType />,
    <ManualInput />,
    <FinishingPage/>
  ];

  const { currentStep } = useContext(SetupContext);
  const { user } = useContext(AuthContext);

  const navigate = useNavigate();

  useEffect(() => {
    const checkUserMatrix = async () => {
      if(user) {
        const res = await CheckMatrix(user);
        if (res === false) {
          navigate("/setup");
        } 
      }
    }

    checkUserMatrix();
  }, []);

  return (
    <main className="bg-allotrix-setup font-allotrix-font min-h-[100vh] md:min-w-[667px] h-full w-full text-[white] overflow-y-scroll">
      <section className="pt-20 w-full md:px-8 px-3 py-20 flex flex-col gap-4">
        <div className="flex gap-4 items-center pt-7">
          <Link to={"/committee"} className="text-2xl">
            <FaArrowLeft />
          </Link>
          <h2 className="text-2xl">Add New Committee</h2>
        </div>
        <aside className="text-[black]">{components[currentStep]}</aside>
      </section>
    </main>
  );
};

export default AddNewCommittee;
