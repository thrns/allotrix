import React from 'react';
import { PRELOADS } from '../utils/constants';

const Preloader = () => {

    const randomIndex = Math.floor(Math.random() * PRELOADS.length);

    return (
        <div className="fixed top-0 left-0 w-full h-full flex flex-col items-center justify-center bg-allotrix-bg z-50">
            <div className="scene">
                <div className="cube-wrapper">
                    <div className="cube">
                        <div className="cube-faces">
                            <div className="cube-face shadow flex h-full w-full items-center justify-center">
                                <img src="/a-logo.svg" alt="AV" />
                            </div>
                            <div className="cube-face bottom">
                                <img src="/a-logo.svg" alt="AV" />
                            </div>
                            <div className="cube-face top flex h-full w-full items-center justify-center">
                                <img src="/a-logo.svg" alt="AV" />
                            </div>
                            <div className="cube-face left flex h-full w-full items-center justify-center">
                                <img src="/a-logo.svg" alt="AV" />
                            </div>
                            <div className="cube-face right flex h-full w-full items-center justify-center">
                                <img src="/a-logo.svg" alt="AV" />
                            </div>
                            <div className="cube-face back flex h-full w-full items-center justify-center">
                                <img src="/a-logo.svg" alt="AV" />
                            </div>
                            <div className="cube-face front flex h-full w-full items-center justify-center">
                                <img src="/a-logo.svg" alt="AV" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <article className='mb-44 text-allotrix-text font-allotrix-font text-lg font-extralight'>
                <h4 className='text-md font-bold text-center'>
                    {PRELOADS[randomIndex].key}
                </h4>
                <p className='text-center px-32'>
                    {PRELOADS[randomIndex].value}
                </p>
            </article>
        </div>
    )
}

export default Preloader
