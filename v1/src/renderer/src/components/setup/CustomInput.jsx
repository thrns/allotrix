import {React, useContext, useEffect, useState} from 'react'
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import { SetupContext } from '../../contexts/SetupContext';
import { IoHelpCircle } from 'react-icons/io5';

const CustomInput = () => {

    const { prevStep, nextStep, setup, comSize, setComSize, countryData,  setCountryData } = useContext(SetupContext); //const committeeData = setup.committees;
    const committeeData = setup.committees;


    const [errors, setErrors] = useState({matrixError: ""})

    useEffect(() => {
      
      //obj for tracking countries in matrix 
      const startingCountryData = committeeData.reduce((acc, committee) => {

        let committeeName = committee.name;
        console.log(committeeName)
        

        acc[committeeName] = {
          mostPertinent: [],
          moderatelyPertinent: [],
          leastPertinent: [],
        };

        console.log("acc", acc)
        console.log("country data", countryData)

        return acc;
      }, {});
      console.log("country data", countryData)

      //obj for com size tracking
      const CommitteeSizeData = Object.fromEntries(
        committeeData.map(committee => [
          committee.name,
          0
        ])
      );
      if (Object.keys(countryData).length === 0) {
        setCountryData(startingCountryData);
        setComSize(CommitteeSizeData)


      }
    }, [committeeData]);



    const handleNext = () => {
      // Iterate over each key in countryData
      for (const committeeName in countryData) {

        const committee = countryData[committeeName];
    
        if (
          committee.mostPertinent.length === 0 ||
          committee.moderatelyPertinent.length === 0 ||
          committee.leastPertinent.length === 0
        ) {
          setErrors(prevErrors => ({
            ...prevErrors,
            matrixError: `Fields in ${committeeName} are empty.`
          }));
          return; // Stop further iteration for this committee
        }
      }
    
      nextStep();
    };
    
  
      

    const handleChange = (e) => {
      const { name, value } = e.target;

      const lastSpaceIndex = name.lastIndexOf(" ");
      let committeeName = name.slice(0, lastSpaceIndex).trim();
      console.log("CommitteeName: ", committeeName)
     
      const pertinencyType = name.slice(lastSpaceIndex + 1).trim();


      const updatedCommittee = {
        ...countryData[committeeName],
        [pertinencyType]: value.split(",").map(country => country.toUpperCase())
      };
    
      setCountryData(prevStates => ({
        ...prevStates,
        [committeeName]: updatedCommittee
      }));

      const newComSize = {};
      Object.keys(countryData).forEach(key => {
        let size = 0;
        const committee = countryData[key];

        Object.keys(committee).forEach(pert => {
          size += committee[pert].length;
        });
        newComSize[key] = size;
      });
    
      setComSize(prevComSize => ({
        ...prevComSize,
        ...newComSize
      }));
            console.log("comSize: ", comSize)
      


      };

    const handleHeight = (e) => {
      let component = e.target;
      if (component) {
        component.style.height = 'auto'; 
        component.style.height = `${component.scrollHeight}px`; 
      }
    };
   
    

  return (
    <main>
        <section className='border-2 border-allotrix-std rounded-md font-allotrix-font '>
          <nav className='text-lg font-allotrix-font px-4 py-2 rounded-md border-b-2 border-allotrix-std bg-[#242529] text-[white]'>
              <h3 className='flex items-center gap-1'>
                Custom Input
                <span className='text-2xl'>
                  <IoHelpCircle />
                </span>
              </h3>
          </nav>

          {
          committeeData.map((com, index) => (
            <article className='border-2 rounded-md font-allotrix-font m-4' key={index}>
              <nav className='text-lg font-allotrix-font px-4 py-2 rounded-md  bg-[#242529] text-[white]'>

                {/*Committee name */}
                <h3 className='flex text-2xl items-center gap-1 text-bold'>
                  {com.name}
                </h3>
                {/*Countries Count */}
                <span className={comSize[com.name] > com.members ? 'text-allotrix-std' : 'text-[#fff]'}>
                  Country Count: {comSize[com.name]}/{com.members}
                </span>
              </nav>
              <div className='px-5 py-6 text-[#fff]'>

                {/*most pertinent */}
                <label className="block mb-4 ">
                  <h3 className='flex  gap-2'>Most Pertinent:
                    <span className='text-xl self-center'>
                          <IoHelpCircle />
                    </span>
                  </h3>
                  
                  <textarea
                    className='resize-none text-[#000] block w-full border border-gray-300 rounded-md p-2'
                    rows="1"
                    onChange={(e) => {
                      handleChange(e);
                      handleHeight(e)
                    }}
                    value={countryData[com.name]?.mostPertinent || ""}
                    placeholder='countries separated by commas'
                    name={com.name + " " + "mostPertinent"}
                  ></textarea>
                </label>


                {/*moderately pertinent */}

                <label className="block mb-4">
                <h3 className='flex  gap-2'>Moderately Pertinent:
                    <span className='text-xl self-center'>
                          <IoHelpCircle />
                    </span>
                  </h3>
                  <textarea
                    className='resize-none text-[#000] block w-full border border-gray-300 rounded-md p-2'
                    rows="1"
                    value={countryData[com.name]?.moderatelyPertinent || ""}

                    onChange={(e) => {
                      handleChange(e);
                      handleHeight(e)
                    }}            placeholder='countries separated by commas'
                    name={com.name + " " + "moderatelyPertinent"}
                  ></textarea>
                </label>


                {/*least pertinent */}

                <label className="block mb-4">
                <h3 className='flex  gap-2'>Least Pertinent:
                    <span className='text-xl self-center'>
                          <IoHelpCircle />
                    </span>
                  </h3>
                  <textarea
                    className='resize-none text-[#000] block w-full border border-gray-300 rounded-md p-2'
                    rows="1"
                    value={countryData[com.name]?.leastPertinent || ""}

                    onChange={(e) => {
                      handleChange(e);
                      handleHeight(e)
                    }}            placeholder='countries separated by commas'
                    name={com.name + " " + "leastPertinent"}
                  ></textarea>
                </label>
              </div>
            </article>
                  ))
                }
            <p className={ 'text-allotrix-std text-sm mt-1 ml-4'}>
                            {errors.matrixError}
                        </p>
          
        </section>
        <div className='justify-end flex items-center gap-3 '>
       
                    <button onClick = {prevStep} className='text-lg text-[white] flex items-center gap-3 rounded-lg border-2 border-allotrix-std bg-allotrix-setup py-1 px-5 mt-5 active:scale-95' >
                    <FaArrowLeft /> Prev
                    </button>
            
                    <button onClick={handleNext } className='text-lg text-[white] flex items-center gap-3 rounded-lg border-2 border-allotrix-std bg-allotrix-setup py-1 px-5 mt-5 active:scale-95' >
                    Next <FaArrowRight />
                    </button>

              </div>
    </main>
  )
}

export default CustomInput