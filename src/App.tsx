import React from 'react'
import HeroSection from './component/HeroSection'
import Section2 from './component/Section2'
import Navbar from './component/Navbar'
import './App.css'
const App = () => {
  return (
    <div className='w-[100%] overflow-hidden'>
       
       <div className='w-full flex justify-center z-50'>
   <Navbar></Navbar>
       </div>
     
 
      <HeroSection></HeroSection>
      <Section2></Section2>
    </div>
  )
}

export default App