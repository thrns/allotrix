import React from 'react';
import Alloted from '../assets/allotedParticipants.svg';
import People from '../assets/Group 56.svg';
import OpenLink from '../assets/SHARE.svg';
import Waitlist from '../assets/waitListed.svg';
import ComSvg from '../assets/Committee logo.svg';
import Automate from '../assets/Automate Logo.svg';
import { FaArrowRotateRight } from "react-icons/fa6";
import { RiShareBoxLine } from "react-icons/ri";

const Dashboard = () => {
  return (
    <main className='bg-allotrix-setup font-allotrix-font min-h-[100vh] h-[100%] w-full text-[white]'>
      <section className='pt-20 w-full px-8 flex flex-col gap-2'>
        <div className='w-full flex gap-2 h-[20%]'>
          <article className='relative py-4 px-3 rounded-xl bg-[#232323] border-[3px] border-[#EF4036] w-[25%] min-w-[216px] min-h-[158px]'>
            <aside className='h-16 w-16'>
              <img draggable={false} className='max-h-full max-w-full' src={People} alt="people" />
            </aside>
            <h5 className='text-[16px]'>
              Total Participants
            </h5>
            <h4 className='text-[#6D6969] text-[20px]'>
              199
            </h4>
            <a href="/" className='text-[20px] absolute top-3 right-3'>
              <RiShareBoxLine />
            </a>
          </article>
          <article className='relative py-4 px-3 rounded-xl bg-[#232323] border-[3px] border-[#EF4036] w-[25%] min-w-[216px] min-h-[158px]'>
            <aside className='h-16 w-16'>
              <img draggable={false} className='max-h-full max-w-full' src={Alloted} alt="people" />
            </aside>
            <h5 className='text-[16px]'>
              Alloted Participants
            </h5>
            <h4 className='text-[#6D6969] text-[20px]'>
              100
            </h4>
            <a href="/" className='text-[20px] absolute top-3 right-3'>
              <RiShareBoxLine />
            </a>
          </article>
          <article className='relative py-4 px-3 rounded-xl bg-[#232323] border-[3px] border-[#EF4036] w-[25%] min-w-[216px] min-h-[158px]'>
            <aside className='h-16 w-16'>
              <img draggable={false} className='max-h-full max-w-full' src={Waitlist} alt="people" />
            </aside>
            <h5 className='text-[16px]'>
              Waitlisted
            </h5>
            <h4 className='text-[#6D6969] text-[20px]'>
              0
            </h4>
            <a href="/" className='text-[20px] absolute top-3 right-3'>
              <RiShareBoxLine />
            </a>
          </article>
          <article className='relative py-4 px-3 rounded-xl bg-[#232323] border-[3px] border-[#EF4036] w-[25%] min-w-[216px] min-h-[158px]'>
            <aside className='h-16 w-16'>
              <img draggable={false} className='max-h-full max-w-full' src={ComSvg} alt="people" />
            </aside>
            <h5 className='text-[16px]'>
              Committees
            </h5>
            <h4 className='text-[#6D6969] text-[20px]'>
              6
            </h4>
            <a href="/" className='text-[20px] absolute top-3 right-3'>
              <RiShareBoxLine />
            </a>
          </article>
        </div>
        <div className='w-full gap-2 flex h-[60%]'>
          <article className='p-4 rounded-xl bg-[#0B0B0B] border-[3px] border-[white] w-[50%] min-w-[439px] min-h-[262px]'>
            <aside className='flex items-center justify-between'>
              <h5 className='text-2xl'>
                Console
              </h5>
              <button className='flex items-center gap-2 text-[#686565] border-2 border-[#686565] rounded-lg text-sm px-2 py-1'>
                <FaArrowRotateRight />
                Refresh
              </button>
            </aside>
          </article>
          <article className='px-4 py-2 rounded-xl bg-[#232323] border-[3px] border-[white] w-[50%] min-w-[439px] min-h-[262px]'>
            <aside className='flex flex-col items-center gap-3 my-5'>
              <img draggable={false} className='h-16 w-16' src={Automate} alt="logo" />
              <h3 className='text-3xl font-extrabold'>
                Automate
              </h3>
              <button className='border-2 border-[#EF4036] rounded-lg px-10 py-3 text-lg'>
                Start Automation
              </button>
            </aside>
            <div className='flex items-center justify-between w-full'>
                <button className='flex items-center gap-2 text-[#686565] border-2 border-[#686565] rounded-lg text-sm px-2 py-1'>
                  Email Automation: On
                </button>
                <button className='flex items-center gap-2 text-[#686565] border-2 border-[#686565] rounded-lg text-sm px-2 py-1'>
                  Report 
                  <RiShareBoxLine />
                </button>
              </div>
          </article>
        </div>
        <div className='w-full flex gap-2 h-[20%]'>
          <article className='p-4 rounded-xl bg-[#232323] border-[3px] border-[#EF4036] w-[28%] min-w-[244px] min-h-[158px] flex flex-col items-start'>
            <h5 className='text-2xl'>
              Audit Log
            </h5>
            <button className='border-2 border-[#EF4036] rounded-lg px-10 py-3 self-center mt-5 text-lg'>
              View
            </button>
          </article>
          <article className='p-4 rounded-xl bg-[#232323] border-[3px] border-[#EF4036] w-[28%] min-w-[244px] min-h-[158px] flex flex-col items-start'>
            <h5 className='text-2xl'>
              Email Status
            </h5>
            <button className='border-2 border-[#EF4036] rounded-lg px-10 py-3 self-center mt-5 text-lg'>
              View
            </button>
          </article>
          <article className= 'py-4 px-3 rounded-xl bg-[#232323] border-[3px] border-[#EF4036] w-[44%] min-w-[382px] min-h-[158px] flex flex-col items-start'>
            <h5 className='text-2xl'>
              Verify Allotments
            </h5>
            <button className='border-2 border-[#EF4036] rounded-lg px-10 py-3 self-center mt-5 text-lg'>
              View
            </button>
          </article>
        </div>
      </section>
    </main>
  )
}

export default Dashboard;
