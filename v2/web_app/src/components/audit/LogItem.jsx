import React from 'react';

const LogItem = ({ log }) => {
    return (
        <article className="px-8 py-3 rounded-lg flex flex-col md:flex-row gap-2 justify-between border border-allotrix-std">
            <h2 className="text-[#ffffff] text-lg font-bold">
                {log.title}
            </h2>
            <h2 className="text-[#6D6969] text-lg">
                {log.timestamp}
            </h2>
        </article>
    )
}

export default LogItem;