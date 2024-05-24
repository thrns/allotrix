import { React, useContext, useEffect, useState } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { SetupContext } from "../../contexts/SetupContext";
import { IoHelpCircle } from "react-icons/io5";
import { official_country_maker } from "../../utils/algorithm/ai/official_country";
import { LoaderContext } from "../../contexts/LoaderContext";
import Loader from '../Loader';
import { Tooltip } from "react-tooltip";
import TipContent from "../TipContent";

const CustomInput = () => {
  const {
    prevStep,
    nextStep,
    setup,
    comSize,
    setComSize,
    countryData,
    setCountryData,
  } = useContext(SetupContext); //const committeeData = setup.committees;
  const committeeData = setup.committees;

  const [errors, setErrors] = useState({ matrixError: "" });

  const { loading, setLoading } = useContext(LoaderContext);

  

  //optimize the countries

  const optimizeCountries = async () => {
    setLoading(true);
    console.log(countryData)
    var countries = []
    for (const committeeName of Object.keys(countryData)) {
      const lowerCaseCommitteeName = committeeName.toLowerCase();
      const non_comm = ["aippm" , "us senate" ,"lok sabha" ,"tnla","icc","icj","us congress","ccc","continue crisis committee","ipc","ipj","ipp","photography","journalism", "ad hoc"];
      if (non_comm.indexOf(lowerCaseCommitteeName) != -1) {
        continue;
      }

      //putting all the counties in a array
      var pertinencyCategories = ["mostPertinent","moderatelyPertinent","leastPertinent"];
      for (const category of pertinencyCategories) {
        if (countryData[committeeName][category].length == 0){
          countries.push('');
        }else{
          for (const country in countryData[committeeName][category]){
            countries.push(countryData[committeeName][category][country])
          }   
        }
      }
    }

    //calling the official country function
    try{
      countries = await official_country_maker(countries);
      console.log(countries);
    }catch(error){
      console.error(error);
    }

    let acc = {}
    //putting the countries back in order
    const non_comm = ["aippm" , "us senate" ,"lok sabha" ,"tnla","icc","icj","us congress","ccc","continue crisis committee","ipc","ipj","ipp","photography","journalism", "ad hoc"];
    for (const committeeName of Object.keys(countryData)) {
      acc[committeeName] = {}
      const lowerCaseCommitteeName = committeeName.toLowerCase();

      if (non_comm.indexOf(lowerCaseCommitteeName) != -1) { //non commitees detected
        acc[committeeName] = countryData[committeeName];
        continue;
      }

      var pertinencyCategories = ["mostPertinent","moderatelyPertinent","leastPertinent"];
      for (const category of pertinencyCategories) {
        acc[committeeName][category] = [];
        if (countryData[committeeName][category].length != 0){
          acc[committeeName][category] = countries.slice(0,countryData[committeeName][category].length);

          countries = countries.slice(countryData[committeeName][category].length);
        }
      }
    }
    console.log(acc);
    setCountryData(acc);
    setLoading(false);
  };

  const handleNext = () => {
    nextStep();
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    const lastSpaceIndex = name.lastIndexOf(" ");
    let committeeName = name.slice(0, lastSpaceIndex);
    console.log("CommitteeName: ", committeeName);

    const pertinencyType = name.slice(lastSpaceIndex + 1);

    const updatedCommittee = {
      ...countryData[committeeName],
      [pertinencyType]: value
        .split(",")
    };

    setCountryData((prevStates) => ({
      ...prevStates,
      [committeeName]: updatedCommittee,
    }));

    const newComSize = {};
    Object.keys(countryData).forEach((key) => {
      let size = 0;
      const committee = countryData[key];

      Object.keys(committee).forEach((pert) => {
        size += committee[pert].length;
      });
      newComSize[key] = size;
    });

    setComSize((prevComSize) => ({
      ...prevComSize,
      ...newComSize,
    }));
    console.log("comSize: ", comSize);
  };


  //size tracking
  useEffect(() => {
    // Initialize country data
    const startingCountryData = committeeData.reduce((acc, committee) => {
      let committeeName = committee.name;
      acc[committeeName] = {
        mostPertinent: [],
        moderatelyPertinent: [],
        leastPertinent: [],
      };
      return acc;
    }, {});
  
    // Initialize committee size data
    const committeeSizeData = committeeData.reduce((acc, committee) => {
      acc[committee.name] = 0;
      return acc;
    }, {});
  
    // Update state with initial data if countryData is empty
    if (Object.keys(countryData).length === 0) {
      setCountryData(startingCountryData);
      setComSize(committeeSizeData);
    }
  }, [committeeData, countryData]);


