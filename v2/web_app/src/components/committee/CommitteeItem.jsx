import React, { useContext } from 'react';
import { AiFillDelete } from "react-icons/ai";
import { MatrixContext } from '../../contexts/MatrixContext';
import Popup from 'reactjs-popup';
import Confirmation from '../Confirmation';

const CommitteeItem = ({ name, size, removeCommittee, setRemoveCommittee }) => {

  const { deleteCommittee } = useContext(MatrixContext);

  return (
    <article className="bg-[#232323] p-8 rounded-lg flex flex-col gap-3 md:flex-row justify-between items-center border border-allotrix-std">
        <h2 className="text-[#ffffff] text-lg font-bold text-center md:text-left">
          {name}
        </h2>
        <article className='flex flex-col md:flex-row gap-2 items-center md:gap-20'>
          <h2 className="text-[#6D6969] mt-1 align items-center text-lg">
            Committee Size: {size}
          </h2>
          {
            removeCommittee && (
              <Popup 
                contentStyle={{ background: 'transparent', border: 'none', display:'flex', justifyContent: 'center', alignItems: 'center'}} 
                overlayStyle={{background: 'rgba(0, 0, 0, .5)'}} 
                trigger={<button className='text-2xl p-1 rounded-lg bg-allotrix-std'>
                  <AiFillDelete />
                </button>} 
                modal 
                nested
              >
                {
                  (close) => (
                    <Confirmation 
                      title={'Are you sure you want to remove this committee?'} 
                      onNo={() => close()} 
                      onYes={() => {
                        deleteCommittee(name);
                        close(); // Close the popup here directly
                        setRemoveCommittee(false);
                      }} 
                    />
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
