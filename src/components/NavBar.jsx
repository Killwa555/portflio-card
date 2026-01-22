import { Menu, X } from 'lucide-react';
import React, { useState } from 'react'

function NavBar() {
    const [isClicked, setIsClicked] = useState(false);
    return (
        <div className='fixed w-[100%] h-[12%] backdrop-blur-2xl z-[105]'>
            <nav className='p-5 relative '>
                <div className='bg-[rgba(7,255,36,100)]/45 h-20 w-full rounded-3xl backdrop-blur-3xl relative  rounded-b-2xl'>
                    <div className=' mx-auto flex items-center justify-between py-7 px-15'>
                        <div className='text-lg md:text-xl lg:text-2xl md:items-center font-bold' style={{ fontFamily: "Rubik+Glitch", letterSpacing: '1px' }}>
                            <a href="#"><h1 className='text-white'>CS<span className='text-blue-950'>Beast</span></h1></a>
                        </div>
                        <div className='hidden md:block md:text-white relative'>
                            <ul className='flex md:space-x-6 lg:space-x-9 flex-col md:flex-row absolute md:relative '>
                                <li><a className='hover:border-b-2 transition-all duration-75 hover:px-3' href="#aboutMe">About Me</a></li>
                                <li><a className='hover:border-b-2 transition-all duration-75 hover:px-3' href="#skills">Skills</a></li>
                                <li><a className='hover:border-b-2 transition-all duration-75 hover:px-3' href="#contact">Contact</a></li>
                            </ul>
                        </div>
                        <div className='md:hidden'>
                            <button onClick={(e) => setIsClicked(!isClicked)} className='cursor-pointer'>{isClicked ? <X color='white' /> : <Menu color='white' />}</button>
                        </div>
                    </div>
                    <div>
                        {isClicked && <div className='flex flex-col items-center p-4 slide-from-top bg-blue-950 rounded-4xl'>
                            <a className='hover:border-b-2 transition-all duration-75 hover:px-3 pb-4 text-lg font-semibold text-white' onClick={(e) => setIsClicked(false)} href="#aboutMe">About Me</a>
                            <a className='hover:border-b-2 transition-all duration-75 hover:px-3 pb-4 text-lg font-semibold text-white' onClick={(e) => setIsClicked(false)} href="#skills">Skills</a>
                            <a className='hover:border-b-2 transition-all duration-75 hover:px-3 pb-4 text-lg font-semibold text-white' onClick={(e) => setIsClicked(false)} href="#contact">Contact</a>
                        </div>}
                    </div>
                </div>
            </nav>
        </div>
    )
}

export default NavBar;