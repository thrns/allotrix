import React from 'react';
import { RxCaretDown } from "react-icons/rx";

const Delegates = ({ delegate }) => {
  return (
    <div className="bg-[#232323] px-8 py-3 min-h-[98px] rounded-lg flex justify-between gap-5 items-center border border-allotrix-std">
      <article className="text-[#ffffff] text-lg font-bold w-[20%]" >
          {delegate.name}
      </article>
      <article className="text-[#ffffff] text-lg w-[10%] text-center">
          {delegate.rank}
      </article>
      <article className="text-[#ffffff] text-lg w-[30%] text-center">
          {delegate.email}
      </article>
      <button className="text-[#ffffff] text-lg font-bold w-[15%] text-center bg-allotrix-std rounded-md p-2 flex gap-2 items-center justify-center" >
          {delegate.committee}
          <RxCaretDown className='text-2xl font-bold' />
      </button>
      <button className="text-[#ffffff] text-lg w-[15%] text-center bg-allotrix-std rounded-md p-2 flex gap-2 items-center justify-center">
          {delegate.country}
          <RxCaretDown className='text-2xl font-bold' />
      </button>
      <article className="text-[#ffffff] text-lg w-[10%] text-center">
          {delegate.rank}
      </article>
    </div>
  )
}

export default Delegates;
