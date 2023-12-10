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
