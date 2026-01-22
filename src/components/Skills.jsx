import React from 'react';

// importing * icons
import css from '../assets/icons/css.svg';
import dart from '../assets/icons/dart.svg';
import db from '../assets/icons/db.svg';
import git from '../assets/icons/git.svg';
import htmll from '../assets/icons/html.svg';
import jss from '../assets/icons/js.svg';
import node from '../assets/icons/nodeJS.svg';
import py from '../assets/icons/py.svg';
import reactt from '../assets/icons/react.svg';
import taill from '../assets/icons/tailwind.svg';
import arduino from '../assets/icons/arduino.svg';
import bugHunter from '../assets/icons/bugHunter.png';
import blueTeam from '../assets/icons/blueTeam.png';
import ctfPlayer from '../assets/icons/ctfPlayer.png';
import webHacker from '../assets/icons/webHacker.png';
import internetSafe from '../assets/icons/internetSafe.svg';


function Skills() {

    let mySkills = [
        {
            icon: htmll,
            name: "HTML",
            color: "rgba(255, 109, 0, 0.7)",
            isRight: false,
            desc: "Building the structural foundation of web applications with semantic standards."
        },
        {
            icon: css,
            name: "CSS",
            color: "rgba(33, 150, 243, 0.7)",
            isRight: true,
            desc: "Crafting responsive and visually stunning layouts using modern styling techniques."
        },
        {
            icon: jss,
            name: "JavaScript",
            color: "rgba(255, 214, 0, 0.7)",
            isRight: false,
            desc: "Implementing complex logic and interactive features for seamless user experiences."
        },
        {
            icon: reactt,
            name: "React",
            color: "rgba(0, 216, 255, 0.7)",
            isRight: true,
            desc: "Developing scalable single-page applications with component-based architecture."
        },
        {
            icon: taill,
            name: "TailwindCss",
            color: "rgba(6, 182, 212, 0.7)",
            isRight: false,
            desc: "Rapid UI development with a utility-first CSS framework for clean and fast styling."
        },
        {
            icon: db,
            name: "Databases",
            color: "rgba(0, 103, 160, 0.7)",
            isRight: true,
            desc: "Designing and managing efficient data storage systems and complex queries."
        },
        {
            icon: node,
            name: "NodeJS(BackEnd)",
            color: "rgba(61, 153, 112, 0.7)",
            isRight: false,
            desc: "Building high-performance server-side applications and RESTful APIs."
        },
        {
            icon: py,
            name: "Python",
            color: "rgba(55, 118, 171, 0.7)",
            isRight: true,
            desc: "Versatile development across AI, Data Science, and Cybersecurity automation."
        },
        {
            icon: dart,
            name: "Dart(Flutter)",
            color: "rgba(2, 119, 189, 0.7)",
            isRight: false,
            desc: "Creating high-quality cross-platform mobile applications for iOS and Android."
        },
        {
            icon: git,
            name: "Git",
            color: "rgba(240, 80, 51, 0.7)",
            isRight: true,
            desc: "Advanced version control and collaborative development workflows."
        },
        {
            icon: arduino,
            name: "Arduino",
            color: "rgba(0, 151, 156, 0.7)",
            isRight: false,
            desc: "Integrating hardware and software to create innovative robotic and IoT solutions."
        },
        {
            icon: bugHunter,
            name: "BugHunter",
            color: "rgba(7, 255, 36, 0.8)",
            isRight: true,
            desc: "Identifying and reporting vulnerabilities to secure digital ecosystems."
        },
        {
            icon: blueTeam,
            name: "BlueTeam(SOC)",
            color: "rgba(0, 82, 204, 0.7)",
            isRight: false,
            desc: "Monitoring and defending systems against cyber threats and intrusions."
        },
        {
            icon: ctfPlayer,
            name: "CTF Player",
            color: "rgba(211, 47, 47, 0.7)",
            isRight: true,
            desc: "Competitive problem-solving in security challenges and cryptography."
        },
        {
            icon: webHacker,
            name: "WebHacker",
            color: "rgba(0, 255, 65, 0.7)",
            isRight: false,
            desc: "In-depth analysis of web application security and penetration testing."
        },
        {
            icon: internetSafe,
            name: "Penetration Tester",
            color: "rgba(155, 17, 30, 0.7)",
            isRight: true,
            desc: "Systematic security assessments to find and fix network vulnerabilities."
        }
    ];
    return (
        <section id='skills' style={{}}>
            <div className='min-h-screen'>
                <div>
                    <h1 className='text-3xl text-center drop-shadow-[0_0_10px_cyan] text-teal-200 mt-15'>My Skills</h1>
                    {mySkills.map((skill, index) => (
                        <div key={index} className='mt-20'>
                            <div className='grid grid-cols-3 pl-13 md:grid-cols-5 gap-6 md:flex items-center md:justify-around'>
                                <div className={`flex justify-center items-center ${skill.isRight ? "order-1 mr-10 w-36" : "order-2 ml-10 w-40"} bg-gray-600/10 rounded-4xl border-2 h-40 w-30 md:h-60 md:w-50 backdrop-blur-xs hover:backdrop-blur-2xl transition-all duration-300`} style={{ borderColor: skill.color, "--skill-color": skill.color, filter: `drop-shadow(2px 2px 25px ${skill.color})` }}>
                                    <img src={skill.icon} alt={skill.name} width={50} />
                                </div>
                                <div className={`${skill.isRight ? "order-2 ml-30" : "order-1"} flex flex-col items-center`}>
                                    <div className='p-2 text-lg font-bold backdrop-blur-xs flex items-center justify-center md:text-4xl' style={{ color: skill.color }}> {skill.name}</div>
                                    <div className='drop-shadow-[0_0_10px_cyan] text-indigo-300 w-47 p-2 font-medium text-center text-sm px-5 md:text-lg md:w-100'>{skill.desc}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section >
    )
}

export default Skills