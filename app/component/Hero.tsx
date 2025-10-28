import { PrimaryButton } from '@/components/ui/Button/Button'
import React from 'react'
import { FaArrowRightLong } from 'react-icons/fa6'
import { PiThermometerSimple } from 'react-icons/pi'

const Hero = () => {
  return (
    <>
       <section className='hero-section relative overflow-hidden'>
           <div className="container ">
              <div className='flex items-center '>
                 <div className="hero-content-wrapper flex flex-col gap-10">
                    <div className='flex flex-col gap-6'>
                      <h1 className='text-5xl font-bold font-poppins text-primary-title line-height-5xl '>Develop Skills to translate your vision into words of action</h1>
                      <p className='text-md font-regular font-dmSans line-height-md text-gray-text-body'>We transform individuals and organizations by building exceptional leaders, teams, and cultures that get results.</p>
                    </div>
                    <ul className='flex items-center gap-6 flex-wrap font-dmSans'>
                        <li className='py-3 border-b-2 border-solid border-[#25256B]'><a href="#" className='text-md font-medium line-height-md flex items-center gap-2' >Art of Communicating <FaArrowRightLong className='text-xs text-blue-600'/></a></li>
                        <li className='py-3 border-b-2 border-solid border-green-600'><a href="#" className='text-md font-medium line-height-md flex items-center gap-2'>Develop your Leadership <FaArrowRightLong className='text-xs text-green-600'/></a></li>
                        <li className='py-3 border-b-2 border-solid border-[#323292]'><a href="#" className='text-md font-medium line-height-md flex items-center gap-2'>Managing in Time <FaArrowRightLong className='text-xs text-blue-700'/></a></li>
                    </ul>
                 </div>
                 <div className="flex-1 mt-6 hero-banner">
                   <div className="hero-banner-right">
                      <div className='image-wrapper'>
                        <img className='h-full w-full ' src="./assets/hero1.png" alt="" />
                      </div>
                   </div>
                 </div>
              </div>
           </div>
       </section>
       
    </>
  )
}

export default Hero