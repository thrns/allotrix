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
            Custom Input
            <span className="text-2xl">
              <IoHelpCircle />
            </span>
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
                  <span className="text-xl self-center">
                    <IoHelpCircle />
                  </span>
                </h3>

                <textarea
                  className="resize-none text-[#000] capitalize block w-full border border-gray-300 rounded-md p-2"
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
                  <span className="text-xl self-center">
                    <IoHelpCircle />
                  </span>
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
                  <span className="text-xl self-center">
                    <IoHelpCircle />
                  </span>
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

        {/* Confirmation Popup */}
        <Popup
        contentStyle={{ background: 'transparent', border: 'none', display:'flex', justifyContent: 'center', alignItems: 'center'}}
          open={open}
          onClose={() => setOpen(false)}
          overlayStyle={{ background: 'rgba(0, 0, 0, .5)' }}
          modal
          nested
        >
          {(close) => (
            <div className='min-w-[700px] font-allotrix-font bg-[#232323] text-[white] rounded-lg hover:cursor-pointer lg:w-[500px] border-[1px] flex flex-col items-center border-solid border-allotrix-std py-4 px-10'>
              <h2 className='text-center font-bold text-2xl my-3'>
                Adding new data...
              </h2>
              <p className='text-center my-5'>
                Are you sure you want to add the new committee-s to the matrix?
              </p>
              <aside className='flex w-[90%] gap-4 items-center px-3'>
                <button
                  ref={closeRef}
                  onClick={() => {
                    close();
                    setOpen(false); // Close the popup
                  }}
                  className='bg-allotrix-std w-[50%] rounded-lg px-8 py-2 my-5'
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    updateDB();
                    close(); // Close the popup
                    setOpen(false); // Close the popup
                  }}
                  className='bg-allotrix-std w-[50%] rounded-lg px-8 py-2 my-5'
                >
                  Update
                </button>
              </aside>
              <h4 className='p-2 border-2 border-allotrix-std rounded-lg border-l-[22px] my-9'>
                <strong>Note: </strong>This will add the new data to your matrix.
              </h4>
            </div>
          )}
        </Popup>
      </section>
      {/*optimise countries bar */}



      <div className="flex flex-col md:flex-row mt-5 justify-between p-4 items-center gap-3  border-2 rounded-md border-allotrix-std bg-[#242529]">
        <p className="text-[white]">Make sure countries are inputed by their official names</p>
          <button
            onClick={optimizeCountries}
            className="text-lg text-[white] flex items-center gap-3 rounded-lg border-2 border-allotrix-std bg-allotrix-setup py-1 px-5 active:scale-95"
          >
            Optimize Countries <FaArrowRight />
          </button>
        
      </div>
      {/*next prev */}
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

export default ManualInput;
