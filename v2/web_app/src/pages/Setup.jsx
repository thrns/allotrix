import React, { useContext, useEffect} from 'react';
import AddCommittee from '../components/setup/AddCommittee';
import Constraints from '../components/setup/Constraints';
import CustomInput from '../components/setup/CustomInput';
import InputMethod from '../components/setup/InputMethod';
import {SetupContext} from '../contexts/SetupContext';
import EmailPref from '../components/setup/EmailPref';
import AutomationPref from '../components/setup/AutomationPref';
import FinishingPage from '../components/setup/FinishingPage';
import Agenda from '../components/setup/Agenda';
import { useNavigate } from 'react-router-dom';
import { CheckMatrix } from '../utils/CheckMatrix';
import { AuthContext } from '../contexts/AuthContext';

const Setup = () => {

  const { currentStep } = useContext(SetupContext);
  const { user } = useContext(AuthContext);

  const navigate = useNavigate();

  useEffect(() => {
    const checkUserMatrix = async () => {
      if(user) {
        const res = await CheckMatrix(user);
        if (res === true) {
          navigate("/dashboard");
        } 
      }
