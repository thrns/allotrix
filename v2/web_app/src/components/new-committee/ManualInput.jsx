import {React, useContext, useEffect, useState, useRef} from 'react'
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import { SetupContext } from '../../contexts/SetupContext';
import { IoHelpCircle } from 'react-icons/io5';
import { NewCommitteeContext } from '../../contexts/NewCommitteeContext';
import Popup from 'reactjs-popup';
import { official_country_maker } from "../../utils/algorithm/ai/official_country";
import { LoaderContext } from '../../contexts/LoaderContext';
import Loader from '../Loader';

const ManualInput = () => {
  const {
    prevStep,
    nextStep,
  } = useContext(SetupContext); //const committeeData = setup.committees; NewCommitteeContext

  const {
    setup,
    comSize,
    setComSize,
    countryData,
    setCountryData,
  } = useContext(NewCommitteeContext);
  const [open, setOpen] = useState(false);
  const closeRef = useRef(null); // Define closeRef


  const committeeData = setup.committees;

  const [errors, setErrors] = useState({ matrixError: "" });



  const { loading, setLoading } = useContext(LoaderContext);
  //optimize the countries

  const optimizeCountries = async () => {
    setLoading(true);
    var countries = []
    for (const committeeName of Object.keys(countryData)) {
      const lowerCaseCommitteeName = committeeName.toLowerCase();
  
      if (lowerCaseCommitteeName === "aippm" || lowerCaseCommitteeName === "lok sabha") {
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
    }catch(error){
      console.error(error);
    }

    let acc = {}
    //putting the countries back in order
    for (const committeeName of Object.keys(countryData)) {
      acc[committeeName] = {}
      const lowerCaseCommitteeName = committeeName.toLowerCase();
  
      if (lowerCaseCommitteeName === "aippm" || lowerCaseCommitteeName === "lok sabha") {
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
    setLoading(false);
    setCountryData(acc);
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

  const handleNext = () => {
    setOpen(true);


  };
  const updateDB = () =>{
    nextStep()
  }

   const handleChange = (e) => {
    const { name, value } = e.target;

    const lastSpaceIndex = name.lastIndexOf(" ");
    let committeeName = name.slice(0, lastSpaceIndex);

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
  };

 //handle height
 useEffect(() => {
  const handleHeight = () => {
    const textareas = document.querySelectorAll("textarea");
    textareas.forEach((textarea) => {
      textarea.style.height = "auto";
      textarea.style.height = `${textarea.scrollHeight}px`;
    });
  };

  handleHeight();
}, [countryData]);

  return (
    <main>
      {loading && (<Loader />)}
      <section className="border-2 border-allotrix-std rounded-md font-allotrix-font ">
        <nav className="text-lg font-allotrix-font px-4 py-2 rounded-md border-b-2 border-allotrix-std bg-[#242529] text-[white]">
          <h3 className="flex items-center gap-1">
