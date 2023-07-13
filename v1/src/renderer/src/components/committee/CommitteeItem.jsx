import React, { useContext } from 'react';
import { AiFillDelete } from "react-icons/ai";
import { MatrixContext } from '../../contexts/MatrixContext';
import Popup from 'reactjs-popup';
import Confirmation from '../Confirmation';

const CommitteeItem = ({ name, size, removeCommittee }) => {

  const { deleteCommittee } = useContext(MatrixContext);

  return (
    <article className="bg-[#232323] p-8 rounded-lg h-96% w-96% flex justify-between items-center border border-allotrix-std">
        <h2 className="text-[#ffffff] text-lg font-bold">
