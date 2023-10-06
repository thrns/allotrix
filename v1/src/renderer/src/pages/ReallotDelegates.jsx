import React from 'react';
import Delegates from '../components/reallotment/Delegates';

const ReallotDelegates = () => {

    const delegates = [
        {
            name: "Rakesh Karthik",
            rank: "108",
            email: "rakeshkarthik@gmail.com",
            committee: "UNHRC",
            country: "Romania"
        },
        {
            name: "Atheeb Hussain",
            rank: "10",
            email: "rakeshkarthik@gmail.com",
            committee: "UNHRC",
            country: "Romania"
        },
        {
            name: "Tharun Pranav",
            rank: "20",
            email: "rakeshkarthik@gmail.com",
            committee: "UNHRC",
            country: "Romania"
        },
        {
            name: "Mohamed Aashir",
            rank: "118",
            email: "rakeshkarthik@gmail.com",
            committee: "UNHRC",
            country: "Romania"
        },
        {
            name: "Soniah Naren",
            rank: "77",
            email: "rakeshkarthik@gmail.com",
            committee: "UNHRC",
            country: "Romania"
        },
        {
            name: "Aryaan Abdullah",
            rank: "128",
            email: "rakeshkarthik@gmail.com",
            committee: "UNHRC",
            country: "Romania"
        },
    ]

    return (
        <main className='bg-allotrix-setup font-allotrix-font min-h-[100vh] min-w-[667px] h-full w-full text-[white] overflow-y-scroll'>
            <section className="py-20 w-full px-8 flex flex-col gap-4">
                {
                    delegates.map((delegate) => (
                        <Delegates delegate={delegate} />
                    ))
                }
            </section>
        </main>
    )
}

export default ReallotDelegates;
