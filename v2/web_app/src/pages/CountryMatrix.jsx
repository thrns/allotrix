import React, { useContext, useEffect, useState } from "react";
import SearchBar from "../components/SearchBar";
import { MatrixContext } from "../contexts/MatrixContext";
import { useNavigate, useParams } from "react-router-dom";
import { FaCheck, FaTimes } from "react-icons/fa";
import Popup from "reactjs-popup";
import Confirmation from "../components/Confirmation";
import AddNewCountries from "../components/matrix/AddNewCountries";
import { CheckMatrix } from "../utils/CheckMatrix";
import { AuthContext } from "../contexts/AuthContext";

const CountryMatrix = ({ openSidebar, setOpenSidebar }) => {

  const { committee: committeeName } = useParams();
  const { committeeMatrix, deleteCountries } = useContext(MatrixContext);
  const { user } = useContext(AuthContext);

  const [searchTerm, setSearchTerm] = useState(null);
  const [leastPertCountries, setLeastPertCountries] = useState([]);
  const [modPertCountries, setModPertCountries] = useState([]);
  const [mostPertCountries, setMostPertCountries] = useState([]);

  const [removeCountries, setRemoveCountries] = useState(false);
  const [selectedCountries, setSelectedCountries] = useState([]);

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

  useEffect(() => {
    setOpenSidebar(true);
  }, [openSidebar]);

  useEffect(() => {
    if (committeeName && committeeMatrix) {
      const selectedCommittee = Object.entries(committeeMatrix).find(([key]) => key === committeeName);
      
      if (selectedCommittee) {
        const [, committeeData] = selectedCommittee; // Destructure to get committee data
        setLeastPertCountries(committeeData.leastPertinent);
        setModPertCountries(committeeData.moderatelyPertinent);
        setMostPertCountries(committeeData.mostPertinent);
      }
    }
  }, [committeeName, committeeMatrix]);
  

  const filteredLeastPertCountries = searchTerm
    ? Object.entries(leastPertCountries).filter(([key, country]) =>
        country.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    : Object.entries(leastPertCountries);

  const filteredModPertCountries = searchTerm
    ? Object.entries(modPertCountries).filter(([key, country]) =>
        country.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    : Object.entries(modPertCountries);

  const filteredMostPertCountries = searchTerm
    ? Object.entries(mostPertCountries).filter(([key, country]) =>
        country.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    : Object.entries(mostPertCountries);

  const handleSelectCountry = (country) => {
    if(removeCountries) {
      setSelectedCountries((prevSelected) => {
        if (prevSelected.includes(country)) {
          return prevSelected.filter((selectedCountry) => selectedCountry !== country);
        } else {
          return [...prevSelected, country];
        }
      });
    } else {
      return;
    }
  };

  const clearSelection = () => {
    setSelectedCountries([]);
    setRemoveCountries(false);
  };

  return (
    <main className="bg-allotrix-setup font-allotrix-font min-h-[100vh] md:min-w-[884px] h-full w-full text-[white] overflow-y-scroll">
      <section className="py-20 w-full md:px-8 px-3 flex flex-col gap-4">
        <div className='flex flex-col md:flex-row gap-2'>
          <AddNewCountries committeeName={committeeName} />
          <button onClick={() => setRemoveCountries(!removeCountries)} className='bg-[#242529] rounded-md py-3 px-5 text-xl md:w-[50%]'>
            Remove countries
          </button>
        </div>
        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        {
          removeCountries && (
            <div className="bg-[#242529] md:rounded-full rounded-md py-2 px-7 flex flex-col md:flex-row gap-3 items-center justify-between">
              <div className="flex items-center">
                {selectedCountries.length > 0 && (
                  <FaTimes onClick={clearSelection} className="mr-2 cursor-pointer" />
                )}
                <h4 className="text-xl">
                  {selectedCountries.length > 0 ? `${selectedCountries.length} ${selectedCountries.length > 1 ? 'countries' : 'country'} selected` : 'Select Countries'}
                </h4>
              </div>
              {selectedCountries.length > 0 && (
                <Popup contentStyle={{ background: 'transparent', border: 'none', display:'flex', justifyContent: 'center', alignItems: 'center'}} overlayStyle={{background: 'rgba(0, 0, 0, .5)'}} trigger={<button className="text-lg px-8 py-1 bg-allotrix-std rounded-lg">
                  Delete
                </button>} modal nested>
                  {
                    (close) => (
                      <Confirmation title={"Are you sure of deleting these countries"} onYes={() => {deleteCountries(committeeName, selectedCountries); setRemoveCountries(false); setSelectedCountries([]);}} onNo={() => close()} />
                    )
                  } 
                </Popup>
              )}
            </div>
          )
        }
        <div className="grid md:grid-cols-3 grid-cols-1 gap-4 md:p-10 p-3 rounded-lg bg-[#18191B]">
          <article className="flex flex-col gap-4">
            <h2 className="text-center text-xl">
              Most Pertinent
            </h2>
            {
              filteredMostPertCountries.map(([key, country], index) => (
                <div key={index} onClick={() => handleSelectCountry(country)} className={`bg-[#232323] ${removeCountries && selectedCountries.includes(country) && "opacity-35"} relative ${removeCountries && 'cursor-pointer'} p-6 min-w-[190px] rounded-lg flex justify-center items-center border border-allotrix-std`}>
                  {
                    removeCountries && (
                      <aside onClick={() => handleSelectCountry(country)} className={`absolute cursor-pointer top-2 right-2 rounded-sm p-[2px] ${selectedCountries.includes(country) ? "bg-allotrix-std": "bg-[white]"}`}>
                        <FaCheck className="text-[12px]" />
                      </aside>
                    )
                  }
                  <span className="text-allotrix-text py-1 px-3 m-1 rounded font-bold overflow-hidden text-ellipsis whitespace-nowrap">
                    {country}
                  </span>
                </div>
              ))
            }
          </article>
          <article className="flex flex-col gap-4">
            <h2 className="text-center text-xl">
              Moderately Pertinent
            </h2>
            {
              filteredModPertCountries.map(([key, country], index) => (
                <div key={index} onClick={() => handleSelectCountry(country)} className={`bg-[#232323] ${removeCountries && selectedCountries.includes(country) && "opacity-35"} relative p-6 ${removeCountries && 'cursor-pointer'} min-w-[190px] rounded-lg flex justify-center items-center border border-allotrix-std`}>
                  {
                    removeCountries && (
                      <aside onClick={() => handleSelectCountry(country)} className={`absolute cursor-pointer top-2 right-2 rounded-sm p-[2px] ${selectedCountries.includes(country) ? "bg-allotrix-std": "bg-[white]"}`}>
                        <FaCheck className="text-[12px]" />
                      </aside>
                    )
                  }
                  <span className="text-allotrix-text py-1 px-3 m-1 rounded font-bold overflow-hidden text-ellipsis whitespace-nowrap">
                    {country}
                  </span>
                </div>
              ))
            }
          </article>
          <article className="flex flex-col gap-4">
            <h2 className="text-center text-xl">
              Least Pertinent
            </h2>
            {
              filteredLeastPertCountries.map(([key, country], index) => (
                <div key={index} onClick={() => handleSelectCountry(country)} className={`bg-[#232323] ${removeCountries && selectedCountries.includes(country) && "opacity-35"} relative p-6 min-w-[190px] ${removeCountries && 'cursor-pointer'} rounded-lg flex justify-center items-center border border-allotrix-std`}>
                  {
                    removeCountries && (
                      <aside onClick={() => handleSelectCountry(country)} className={`absolute cursor-pointer top-2 right-2 rounded-sm p-[2px] ${selectedCountries.includes(country) ? "bg-allotrix-std": "bg-[white]"}`}>
                        <FaCheck className="text-[12px]" />
                      </aside>
                    )
                  }
                  <span className="text-allotrix-text py-1 px-3 m-1 rounded font-bold overflow-hidden text-ellipsis whitespace-nowrap">
                    {country}
                  </span>
                </div>
              ))
            }
          </article>
        </div>
        {
          filteredLeastPertCountries.length === 0 && filteredModPertCountries.length === 0 && filteredMostPertCountries.length === 0 && searchTerm && (
            <h2 className='text-center text-[gray]'>
              Countries of name <strong>"{searchTerm}"</strong> not found
            </h2>
          )
        }
        {
          filteredLeastPertCountries.length === 0 && filteredModPertCountries.length === 0 && filteredMostPertCountries.length === 0 && !searchTerm && (
            <h2 className='text-center text-[gray]'>
              Fetching Countries...
            </h2>
          )
        }
      </section>
    </main>
  );
};

export default CountryMatrix;
