import React from 'react';

const TipContent = ({ title, message }) => {
    return (
        <article className='max-w-[600px] text-[black] bg-[white]'>
            <h4 className='text-md font-bold'>
                {title}
            </h4>
            <p className='text-sm text-justify'>
                {message}
            </p>
        </article>
    )
}

export default TipContent;