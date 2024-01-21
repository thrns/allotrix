import React, { useState, useContext} from 'react';
import AddCommittee from '../components/setup/AddCommittee';
import Constraints from '../components/setup/Constraints';
import CustomInput from '../components/setup/CustomInput';
import InputMethod from '../components/setup/InputMethod';
import {SetupContext} from '../contexts/SetupContext';
import EmailPref from '../components/setup/EmailPref';
import AutomationPref from '../components/setup/AutomationPref';
import FinishingPage from '../components/setup/FinishingPage';

const Setup = () => {

  const {currentStep, setCurrentStep} = useContext(SetupContext)
