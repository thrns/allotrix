import React, { useContext } from 'react';
import { SetupContext } from '../contexts/SetupContext';
import { FaArrowLeft } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import DeclareCommittee from '../components/new-committee/DeclareCommittee';
import SetConstraints from '../components/new-committee/SetConstraints';
import InputType from '../components/new-committee/InputType';
import ManualInput from '../components/new-committee/ManualInput';

const AddNewCommittee = () => {

    const components = [<DeclareCommittee />, <SetConstraints />, <InputType />, <ManualInput />];
    const { currentStep } = useContext(SetupContext);

    return (
        <main className='bg-allotrix-setup font-allotrix-font min-h-[100vh] min-w-[667px] h-full w-full text-[white]'>
        <section className="pt-20 w-full px-8 flex flex-col gap-4">
            <div className='flex gap-4 items-center pt-7'>
                <Link to={'/committee'} className='text-2xl'>
                    <FaArrowLeft />
                </Link>
                <h2 className='text-2xl'>
                    Add New Committee
                </h2>
            </div>
            <aside className='text-[black]'>
                {
                    components[currentStep]
                }
            </aside>
        </section>
        </main>
    )
}

export default AddNewCommittee;
