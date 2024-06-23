import React from 'react';

const Delegates = ({ delegate, committeeName, emailStatus }) => {

  const doubleDelegation = committeeName.toLowerCase().includes('double');

  return (
    <div className={`bg-[#232323] px-8 py-3 min-h-[98px] rounded-lg flex justify-between gap-5 items-center border border-allotrix-std ${doubleDelegation && delegate[11] === "Sent" && 'hidden'} ${!doubleDelegation && delegate[8] === "Sent" && 'hidden'}`}>
      <article className="text-[#ffffff] text-lg font-bold w-[20%]" >
        {delegate[0]}
      </article>
      <article className="text-[#ffffff] text-lg w-[20%] text-center overflow-hidden text-ellipsis whitespace-nowrap">
        {
          doubleDelegation ? delegate[2] : delegate[1]
        }
      </article>
      <article className="text-[#ffffff] text-lg w-[20%] text-center" >
        {
          doubleDelegation ? delegate[9] : delegate[6]
        }
      </article>
      <article className="text-[#ffffff] text-lg w-[10%] text-center" >
        {
          doubleDelegation ? delegate[7] : delegate[4]
        }
      </article>
      <article className="text-[#ffffff] text-lg w-[20%] text-center">
        {
          doubleDelegation ? delegate[8] : delegate[5]
        }
      </article>
      <article className={`text-[#ffffff] text-lg w-[15%] text-center py-1 rounded-md ${emailStatus === "Sent" ? 'bg-[green]': 'bg-allotrix-std'}`}>
        {emailStatus}
      </article>
    </div>
  )
}

export default Delegates;
