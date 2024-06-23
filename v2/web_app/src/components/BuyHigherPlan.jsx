import React from 'react';

const BuyHigherPlan = ({ title, onNo }) => {
    return (
        <div className='w-[320px] bg-[#000000] rounded-2xl hover:cursor-pointer lg:w-[500px] border-[1px] flex flex-col items-center border-solid border-allotrix-std p-4'>
            <aside className='flex gap-3 items-center'>
                <video
                    draggable={false}
                    className={`h-[100px] w-[100px]`}
                    src= {"/s.webm" }
                    alt="logo"
                    loop    
                    muted
                    autoPlay
                />
                <h3 className='text-[#ffffff] font-allotrix-font-secondary text-lg text-left m-2'>
                    {title}
                </h3>
            </aside>
            <article className='flex gap-4 items-center justify-end font-allotrix-font-secondary text-[white] w-full'>
                <button onClick={onNo} className='bg-allotrix-std rounded-md px-6 py-2 mx-auto mt-6 w-[50%]'>
                    Close
                </button>
                <a href='https://allotrix.com' target='blank' className='bg-allotrix-std text-center rounded-md px-6 py-2 mx-auto mt-6 w-[50%]'>
                    Upgrade
                </a>
            </article>
        </div>
    )
}

export default BuyHigherPlan;
