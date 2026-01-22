import React from 'react';
import MatrixRain from './MatrixRain.jsx';
import ll from '../assets/linux.png';

function Hero() {
    return (
        <section id='hero' className='relative h-screen w-full text-teal-300 md:pt-[20%] lg:pt-[5%]'>
            <MatrixRain />

            <div className='flex flex-col md:grid md:grid-cols-2  items-center pt-20 md:px-30 z-20'>
                <div className={`h-80 w-[90%] md:w-[99%] py-20 px-5 rounded-3xl lg:h-[90%]`}>
                    <div className='flex items-center justify-center '>
                        <img alt='linux' className='w-[20rem] lg:w-120 z-20' style={{ border: "2px solid green", borderRadius: "50%" }} src={ll} />
                    </div>
                </div>
                <div className='bg-black/60 backdrop-blur-md p-8 rounded-3xl border border-[#07FF24]/30 max-w-[90%] mx-auto mt-37'>
                    <span className='text-[#07FF24] font-mono text-2xl font-bold'>$ whoami</span>
                    <div className='mt-4 font-mono text-white'>
                        <h1 className='text-3xl lg:text-4xl mb-2'>
                            Abdul Aziz <span className='text-[#07FF24] drop-shadow-neon'>CS_BEAST</span>
                        </h1>
                        <p className='text-gray-300 leading-relaxed text-sm lg:text-lg'>
                            I am a Computer Science student dedicated to mastering the full spectrum of computing.
                            I build, I analyze, and I secure—driving innovation through rigorous technical insight.
                        </p>
                    </div>
                </div>

            </div>
        </section>
    )
}

export default Hero;



