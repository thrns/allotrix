import React from 'react';
import ReallotDialogBox from './ReallotDialogBox';

const Delegates = ({ delegate, committeeName, delegateIndex, searchTerm }) => {

  const doubleDelegation = committeeName.toLowerCase().includes('double');

  const isMatch = (delegate[0].toLowerCase().includes(searchTerm.toLowerCase()) ||
                   delegate[1].toLowerCase().includes(searchTerm.toLowerCase()) ||
                   delegate[5].toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className={`bg-[#232323] px-8 py-3 md:min-h-[98px] rounded-lg flex flex-col md:flex-row justify-between gap-5 md:items-center border border-allotrix-std ${isMatch ? '' : 'hidden'}`}>
      <article className="text-[#ffffff] text-lg font-bold md:w-[20%]" >
        {delegate[0]}
      </article>
      <article className="text-[#ffffff] text-lg md:w-[35%] md:text-center">
        {
          doubleDelegation ? delegate[2] : delegate[1]
        }
      </article>
      <article className="text-[#ffffff] text-lg md:w-[35%] md:text-center" >
        {
          doubleDelegation ? delegate[9] : delegate[6]
        }
      </article>
      <article className="text-[#ffffff] text-lg md:w-[10%] md:text-center" >
        {
          doubleDelegation ? delegate[7] : delegate[4]
        }
      </article>
      <article className="text-[#ffffff] text-lg md:w-[30%] md:text-center">
        {
          doubleDelegation ? delegate[8] : delegate[5]
        }
      </article>
      <ReallotDialogBox delegate={delegate} committeeName={committeeName} delegateIndex={delegateIndex} />
    </div>
  )
}

export default Delegates;
