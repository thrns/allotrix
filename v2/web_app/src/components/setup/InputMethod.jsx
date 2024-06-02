import {React, useContext} from 'react';
import { IoHelpCircle } from 'react-icons/io5';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import { SetupContext } from '../../contexts/SetupContext';
import { Tooltip } from 'react-tooltip';
import TipContent from '../TipContent';

const InputMethod = () => {
  const {prevStep, nextStep } = useContext(SetupContext);

  return (
    <main>
        <section className='border-2 border-allotrix-std rounded-md font-allotrix-font'>
        <nav className='text-lg font-allotrix-font px-4 py-2 rounded-md border-b-2 border-allotrix-std bg-[#242529] text-[white]'>
                    <h3 className='flex items-center gap-1'>
                        Choose Input Method
                        <span data-tooltip-id='inp-tip' className='text-2xl cursor-pointer'>
                            <IoHelpCircle />
                        </span>
                        <Tooltip id='inp-tip' place='right' effect='solid' variant='light' content={<TipContent title={'Input Method'} message={"Choose custom input if you already have a matrix divided into categories (e.g., most pertinent, moderately pertinent, and least pertinent). Paste your countries to optimize them for accuracy. Alternatively, let Allotrix generate and split the matrix for you, while still allowing you to add or remove countries afterward."} />} />
                    </h3>
                </nav>
        <div className='px-5 py-6 flex flex-col gap-6'>
            <button  onClick={nextStep} className='text-xl rounded-lg text-[white] border-2 border-allotrix-std bg-allotrix-setup p-3'>
                Custom Input
            </button>
            <button className='text-xl rounded-lg border-2 text-[#090808] border-allotrix-std bg-allotrix-std p-3'>
                AI Generate
            </button>
        </div>
      </section>
      <div className='justify-end flex items-center gap-3 '>
       
        <button onClick = {prevStep} className='text-lg text-[white] flex items-center gap-3 rounded-lg border-2 border-allotrix-std bg-allotrix-setup py-1 px-5 mt-5 active:scale-95' >
        <FaArrowLeft /> Prev
        </button>

      </div>
    </main>
  )
}

export default InputMethod;
