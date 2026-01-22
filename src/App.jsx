import Hero from "./components/Hero";
import NavBar from "./components/NavBar";
import bgImage from './assets/bg-repeate.png';
import AboutMe from "./components/AboutMe";
import Skills from "./components/Skills";
import ContactMe from "./components/ContactMe";
import MatrixRain from "./components/MatrixRain";



function App() {

  return (
    <div className="relative">

      <MatrixRain />


      <div
        style={{ backgroundImage: `url(${bgImage})` }}
        className='w-fit md:w-full min-h-screen bg-slate-900 bg-center bg-repeat bg-fixed overflow-hidden'
      >
        <NavBar />
        <Hero />
        <AboutMe />
        <Skills />
        <ContactMe />
      </div>
    </div>
  )
}

export default App;
