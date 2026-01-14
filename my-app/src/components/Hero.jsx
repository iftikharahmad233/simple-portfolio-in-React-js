import React from 'react'
import HeroImage from '../assets/ift.jpeg'

const Hero = () => {
  return (
  
    <div className='bg-black text-white py-16 text-center'>
      
    <img src={HeroImage} alt=""  className='mx-auto mb-8 w-48 rounded-lg object-cover transform transition-transform duration-300 hover:scale-105'/>

    <h1 className='text-4xl font-bold'>
      I am {""}
      <span className='text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500 '>Iftikhar Ahmad</span>
      , Frontened Developer
    </h1>
    <p className='mt-4 text-lg text-gray-300'>
      I specialized in bulding Modern and responsives Web Application.
    </p>
    <div className='mt-8 space-x-4'>
      <button className='bg-gradient-to-r from-green-400 to-blue-500 text-white hidden md:inline transform transition-transform duration-300 hover:scale-110 px-4 py-2 rounded-full'>Contact with Me</button>
      <button className='bg-gradient-to-r from-pink-500 to-yellow-500 text-white hidden md:inline transform transition-transform duration-300 hover:scale-110 px-4 py-2 rounded-full'>Resume</button>
    </div>
    </div>
    
  )
}

export default Hero;