import { Icon } from '@iconify/react'
import React from 'react'

const ThankYouSubmission = () => {
  return (
     <>
       <section className='font-dmSans'>
            <div className='max-w-175 mx-auto py-16'>
                 <div className='flex justify-center h-73 '>
                    <img src="/assets/thankyouInquiry.png" alt="" className='h-full w-auto object-cover'/>
                 </div>
                 <div className='mt-6 flex flex-col gap-4'>
                     <div className='text-center'>
                       <p className='text-md font-regular text-gray-text-body line-height-md'>We've received your inquiry and we're excited to help you on your learning journey.</p>
                        <br />
                       <p className='text-md font-regular text-gray-text-body line-height-md'>Our team will get back to you soon. Need a faster response? Connect with us on social media – we're always active and ready to answer your questions!</p>
                     </div>
                     <ul className='flex items-center gap-4 justify-center'>
                        <li><a href="#facebook" className='text-xl'><Icon icon="devicon:facebook"></Icon></a></li>
                        <li><a href="#LinkedIn" className='text-xl'><Icon icon="devicon:linkedin"></Icon></a></li>
                        <li><a href="#instagram" className='text-xl'><Icon icon="skill-icons:instagram"></Icon></a></li>
                        <li><a href="#ticktok" className='text-2xl'><Icon icon="lineicons:tiktok-alt"></Icon></a></li>
                        <li><a href="#twitter" className='text-xl'><Icon icon="fa7-brands:square-x-twitter"></Icon></a></li>
                     </ul>
                 </div>
            </div>
       </section>
     </>
  )
}

export default ThankYouSubmission