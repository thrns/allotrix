import React from 'react';
import { Link } from 'react-router-dom';

const ReallotmentCommitteeMatrix = ({ name, size }) => {
  return (
    <Link to={`/reallotment/${name}`} className="bg-[#232323] p-8 rounded-lg h-96% w-96% flex justify-between items-center border border-allotrix-std">
      <h2 className="text-[#ffffff] text-lg font-bold" >
          {name}
      </h2>
      <h2 className="text-[#6D6969] mt-1 align items-center text-lg">
          Committee Size: {size}
      </h2>
    </Link>
  )
}

export default ReallotmentCommitteeMatrix;
