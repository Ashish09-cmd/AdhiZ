import { IconifyIconComponent } from 'iconify-icon'
import React from 'react'
import { FaArrowRightLong } from 'react-icons/fa6'

const EmpoweringGrowth = () => {
  return (
    <>
      <section className="bg-white empowering-g-section">
        <div className="container py-64">
          <div className="flex md:flex-row flex-col items-center gap-6">
            <div className="flex-1">
              <div className="font-dmSans">
                <h3 className="font-bold mb-6 font-poppins text-2xl text-primary-title">
                  Empowering Growth in You
                </h3>
                <p className="font-dmSans text-md font-regular line-height-md text-gray-800">
                  At ADHIZ, we believe that soft skills are the cornerstone of
                  professional success. Founded by industry veterans and
                  learning experts, we've dedicated ourselves to bridging the
                  gap between technical expertise and interpersonal excellence.
                </p>
                <div className="py-3 mt-6 border-b-2 border-solid border-blue-700 inline-block">
                  <a
                    href="#art"
                    className="text-sm font-medium line-height-sm text-blue-600 items-center inline-flex  gap-2"
                  >
                    Art of Communicating{" "}
                    <FaArrowRightLong className="text-xs text-blue-600" />
                  </a>
                </div>
              </div>
            </div>
            <div className="flex-1">
              <div className="thumbnail-vedio-wrapper relative">
                <div className="thumbnail-image h-full w-full">
                  <img className='h-full w-full object-cover' src="./assets/testimonial-vedio.png" alt="" />
                </div>
                <div className='thumbnail-vedio-icon'>
                  <a href="#youtube vedio" className='flex flex-col gap-2 items-center text-xs font-medium text-white '>
                    <div className='icon-wrapper flex items-center justify-center'>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width={42}
                      height={42}
                      viewBox="0 0 24 24"
                      className='text-blue-600'
                    >
                      <path
                        fill="currentColor"
                        fillRule="evenodd"
                        d="M8.6 5.2A1 1 0 0 0 7 6v12a1 1 0 0 0 1.6.8l8-6a1 1 0 0 0 0-1.6z"
                        clipRule="evenodd"
                      ></path>
                    </svg>
                    </div>
                      Watch our Story
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default EmpoweringGrowth