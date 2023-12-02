import React, { useContext, useEffect, useState } from "react";
import SearchBar from "../components/SearchBar";
import { MatrixContext } from "../contexts/MatrixContext";
import { useParams } from "react-router-dom";

const CountryMatrix = ({ openSidebar, setOpenSidebar }) => {

  const { committee: committeeName } = useParams();
  const { committeeMatrix } = useContext(MatrixContext);

  const [searchTerm, setSearchTerm] = useState("");
  const [countries, setCountries] = useState([]);

  useEffect(() => {
    setOpenSidebar(true);
  }, [openSidebar]);

  useEffect(() => {
    if (committeeName && committeeMatrix) {
      const selectedCommittee = committeeMatrix.find(committee => committee.committeeName === committeeName);
      if (selectedCommittee) {
        const countryMatrix = [
          ...selectedCommittee.leastPertinent,
          ...selectedCommittee.moderatelyPertinent,
          ...selectedCommittee.mostPertinent
        ];
        setCountries(countryMatrix);
      }
    }
  }, [committeeName, committeeMatrix]);

  const filteredCountries = searchTerm
    ? countries.filter((country) =>
        country.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    : countries;

  return (
    <main className="bg-allotrix-setup font-allotrix-font min-h-[100vh] min-w-[884px] h-full w-full text-[white] overflow-y-scroll">
      <section className="py-20 w-full px-8 flex flex-col gap-4">
        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        <div className="grid grid-cols-3 gap-4 p-10 rounded-lg bg-[#18191B]">
          {
            filteredCountries.map((country, index) => (
