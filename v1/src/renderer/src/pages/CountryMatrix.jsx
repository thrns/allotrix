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
