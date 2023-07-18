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
          {name}
        </h2>
        <article className='flex items-center gap-20'>
          <h2 className="text-[#6D6969] mt-1 align items-center text-lg">
            Committee Size: {size}
          </h2>
          {
            removeCommittee && (
              <Popup  overlayStyle={{background: 'rgba(0, 0, 0, .5)'}} trigger={<button onClick={() => deleteCommittee(name)} className='text-2xl p-1 rounded-lg bg-allotrix-std'>
                <AiFillDelete />
              </button>} modal nested>
                {
                  (close) => (
                    <Confirmation title={'Are you sure you want to remove this committee?'} onNo={() => close()} onYes={() => deleteCommittee(name)} />
                  )
                }
              </Popup>
            )
          }
        </article>
    </article>
  )
}

export default CommitteeItem;
