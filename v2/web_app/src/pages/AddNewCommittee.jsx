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
