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
