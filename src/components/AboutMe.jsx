import { Ampersands } from 'lucide-react'
import React from 'react'

export default function AboutMe() {
    return (
        <section id='aboutMe' className='relative max-h-screen drop-shadow-[0_0_10px_cyan] text-teal-200 md:flex md:justify-between md:items-center md:mx-20'>
            <div className='w-100 mt-52 flex flex-col items-center justify-center bg-slate-800/10  ml-10 mt-20 rounded-full md:rounded-3xl md:text-xl text-wrap pr-8 pl-10'>
                <span className='text-2xl md:text-3xl text-violet-300 '>The Philosophy of Depth</span><br />
                <p>I believe true mastery lies in understanding fundamentals from ground zero. I am a perpetual learner who seeks to deconstruct knowledge and build it anew, not just settling for what works, but understanding how it works and why. I embrace diverse fields—from complex AI algorithms to the nuances of UI design—as every domain adds to the holistic technical vision.</p>
            </div>
            <div className='flex flex-col items-center justify-center mt-27 '>
                <h1 className='hidden md:block text-4xl absolute top-0 '>About Me</h1>
                <Ampersands size={60} />
            </div>
            <div className='w-100 flex flex-col items-center justify-center bg-slate-800/10  ml-10 mt-20 rounded-full md:rounded-3xl md:text-xl text-wrap pr-8 pl-4 pb-10'>
                <span className='text-2xl md:text-3xl text-violet-300'>The Driving Ambition</span><br />
                <p>My passion for computer science transcends daily tasks; I aim to leave a lasting mark on the field. Driven by the dream of joining the next generation of innovators, I aspire to achieve the Turing Award—the pinnacle of contribution to how machines think and operate.</p>
            </div>
        </section>
    )
}
