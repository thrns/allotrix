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
      {
        loading && (<Loader />)
      }
      <section className="border-2 border-allotrix-std rounded-md font-allotrix-font ">
        <nav className="text-lg font-allotrix-font px-4 py-2 rounded-md border-b-2 border-allotrix-std bg-[#242529] text-[white]">
          <h3 className="flex items-center gap-1">
            Custom Input
            <span data-tooltip-id="custom-tip" className="text-2xl cursor-pointer">
              <IoHelpCircle />
            </span>
            <Tooltip id="custom-tip" place='right' effect='solid' variant='light' content={<TipContent title={'Custom Input'} message={"Paste your countries and make sure to click on 'optimize' before you proceed."} />} />
          </h3>
        </nav>

        {committeeData.map((com, index) => (
          <article
            className="border-2 rounded-md font-allotrix-font m-4"
            key={index}
          >
            <nav className="text-lg font-allotrix-font px-4 py-2 rounded-md  bg-[#242529] text-[white]">
              {/*Committee name */}
              <h3 className="flex text-2xl items-center gap-1 text-bold">
                {com.name}
              </h3>
              {/*Countries Count */}
              <span
                className={
                  comSize[com.name] > com.members
                    ? "text-allotrix-std"
                    : "text-[#fff]"
                }
              >
                Country Count: {comSize[com.name]}/{com.members}
              </span>
            </nav>
            <div className="px-5 py-6 text-[#fff]">
              {/*most pertinent */}
              <label className="block mb-4 ">
                <h3 className="flex  gap-2">
                  Most Pertinent:
                  <span data-tooltip-id="mostPert-tip" className="text-xl self-center cursor-pointer">
                    <IoHelpCircle />
                  </span>
                  <Tooltip id="mostPert-tip" place='right' effect='solid' variant='light' content={<TipContent message={"Paste your most pertinent countries here."} />} />
                </h3>

                <textarea
                  className="resize-none capitalize text-[#000] block w-full border border-gray-300 rounded-md p-2"
                  rows="1"
                  onChange={(e) => {
                    handleChange(e);
                  }}
                  value={countryData[com.name]?.mostPertinent || ""}
                  placeholder="countries separated by commas"
                  name={com.name + " " + "mostPertinent"}
                ></textarea>
              </label>

              {/*moderately pertinent */}

              <label className="block mb-4">
                <h3 className="flex  gap-2">
                  Moderately Pertinent:
                  <span data-tooltip-id="modPert-tip" className="text-xl self-center cursor-pointer">
                    <IoHelpCircle />
                  </span>
                  <Tooltip id="modPert-tip" place='right' effect='solid' variant='light' content={<TipContent message={"Paste your moderately pertinent countries here."} />} />
                </h3>
                <textarea
                  className="resize-none capitalize text-[#000] block w-full border border-gray-300 rounded-md p-2"
                  rows="1"
                  value={countryData[com.name]?.moderatelyPertinent || ""}
                  onChange={(e) => {
                    handleChange(e);
                  }}
                  placeholder="countries separated by commas"
                  name={com.name + " " + "moderatelyPertinent"}
                ></textarea>
              </label>

              {/*least pertinent */}

              <label className="block mb-4">
                <h3 className="flex  gap-2">
                  Least Pertinent:
                  <span data-tooltip-id="leastPert-tip" className="text-xl self-center cursor-pointer">
                    <IoHelpCircle />
                  </span>
                  <Tooltip id="leastPert-tip" place='right' effect='solid' variant='light' content={<TipContent message={"Paste your least pertinent countries here."} />} />
                </h3>
                <textarea
                  className="resize-none capitalize text-[#000] block w-full border border-gray-300 rounded-md p-2"
                  rows="1"
                  value={countryData[com.name]?.leastPertinent || ""}
                  onChange={(e) => {
                    handleChange(e);
                  }}
                  placeholder="countries separated by commas"
                  name={com.name + " " + "leastPertinent"}
                ></textarea>
              </label>
            </div>
          </article>
        ))}
        <p className={"text-allotrix-std text-sm mt-1 ml-4"}>
          {errors.matrixError}
        </p>
      </section>
      {/*optimise countries bar */}



      <div className="flex mt-5 justify-between p-4 items-center gap-3  border-2 rounded-md border-allotrix-std bg-[#242529]">
        <p className="text-[white]">Make sure countries are inputed by their official names</p>
          <button
            onClick={optimizeCountries}
            className="text-lg text-[white] flex items-center gap-3 rounded-lg border-2 border-allotrix-std bg-allotrix-setup py-1 px-5 active:scale-95"
          >
            Optimize Countries <FaArrowRight />
          </button>
        
      </div>
      {/*next prev bar */}

      <div className="justify-end flex items-center gap-3 ">
        <button
          onClick={prevStep}
          className="text-lg text-[white] flex items-center gap-3 rounded-lg border-2 border-allotrix-std bg-allotrix-setup py-1 px-5 mt-5 active:scale-95"
        >
          <FaArrowLeft /> Prev
        </button>

        <button
          onClick={handleNext}
          className="text-lg text-[white] flex items-center gap-3 rounded-lg border-2 border-allotrix-std bg-allotrix-setup py-1 px-5 mt-5 active:scale-95"
        >
          Next <FaArrowRight />
        </button>
      </div>
    </main>
  );
};

export default CustomInput;
