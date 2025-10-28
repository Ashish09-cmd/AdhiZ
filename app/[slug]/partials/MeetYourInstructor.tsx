import { Icon } from '@iconify/react'
import React from 'react'

const MeetYourInstructor = () => {
  return (
    <>
        <section className="font-dmSans">
             <div className="py-16 max-w-218 mx-auto flex flex-col gap-8">
                <div className='text-center'>
                    <h2 className="font-poppins font-bold text-2xl line-height-2xl text-gray-text-title mb-2 ">Meet your Instructor</h2>
                    <p className='text-md font-regular text-primary-subtitle line-height-md'>Learn from industry leaders with decades of experience in strategic leadership and organizational transformation.</p>
                </div>
                <div className='flex md:flex-row flex-col gap-6 p-6 border md:items-center border-gray-border-darker'>
                   <div className='w-73.5 h-81'>
                       <img className='h-full w-full object-cover' src="https://t3.ftcdn.net/jpg/06/11/89/50/360_F_611895025_3sEm547mzOF1IKMBAVa4fJ7Ifq4z8Eye.jpg" alt="" />
                   </div>
                   <div className='flex-1'>
                    <div className='mb-8'>
                      <div className='mb-6'>
                      <h3 className='font-poppins text-xl font-bold text-gray-text-title mb-4'>Mr. Ashish Chaudhary</h3>
                      <p className='text-gray-text-body font-sm font-regular line-height-sm'>Ashish Chaudhary, the country's most renowned banking leader, teaches you how to transform your passion for finance into a thriving career. This transformative course of...</p>
                      </div>
                      <ul className='flex items-center gap-2'>
                        <li>
                            <a href="#linkedIn" className='text-lg'><Icon icon="devicon:linkedin"></Icon></a>
                        </li>
                        <li>
                            <a href="#Facebook" className='text-lg'><Icon icon="devicon:facebook"></Icon></a>
                        </li>
                        <li>
                            <a href="#Twitter" className='text-lg'><Icon icon="fa7-brands:square-x-twitter"></Icon></a>
                        </li>
                      </ul>
                      </div>
                      <a href="#learnMore" className='flex items-center gap-2 text-sm font-medium text-blue-500 '>Learn More <Icon className='text-sm text-blue-500' icon="material-symbols:arrow-right-alt-rounded"></Icon></a>
                   </div>
                </div>
             </div>
        </section>
    </>
  )
}

export default MeetYourInstructor