import React from 'react';

const ToastMessage = ({ title, message, error }) => {
    return (
        <div className='flex items-center gap-2'>
            <aside className='h-[80px] w-[100px]'>
                {
                    !error ? (
                        <video
                            draggable={false}
                            className={`h-full w-full`}
                            src= {"/HAPPY.webm" }
                            alt="logo"
                            loop
                            muted
                            autoPlay
                        />
                    ) : (
                        <video
                            draggable={false}
                            className={`h-full w-full`}
                            src= {"/SAD.webm" }
                            alt="logo"
                            loop    
                            muted
                            autoPlay
                        />
                    )
                }
            </aside>
            <article>
                <h3 className='font-bold font-allotrix-font-secondary text-allotrix-text text-lg'>
                    {title}
                </h3>
                <p className='font-allotrix-font-secondary text-[gray] text-sm mt-1'>
                    {message}
                </p>
            </article>
        </div>
    )
}

export default ToastMessage;
