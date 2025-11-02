import { Icon } from "@iconify/react";
import React from "react";

const FAQ = () => {
  const FAQCategories = [
    {
      id: 1,
      title: "Getting Started",
    },
    {
      id: 2,
      title: "Training Programs",
    },
    {
      id: 3,
      title: "Corporate Solutions",
    },
    {
      id: 4,
      title: "Billing & Pricing",
    },
    {
      id: 5,
      title: "Technical Support",
    },
  ];
  return (
    <>
      <section className="font-dmSans">
        <div className="py-6 bg-gray-subtle">
          <div className="container">
            <ul className="flex flex-wrap items-center gap-8">
              <li>
                <a
                  href="#faq"
                  className="text-sm font-medium text-gray-text-title"
                >
                  FAQ
                </a>
              </li>
              <li>
                <a
                  href="#Termsandconditions"
                  className="text-sm font-medium text-gray-text-body"
                >
                  Terms And Conditions
                </a>
              </li>
              <li>
                <a
                  href="#privacyPolicy"
                  className="text-sm font-medium text-gray-text-body"
                >
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="container py-16 border-b border-gray-border">
          <div className="max-w-206">
            <h1 className="font-poppins text-4xl line-height-4xl font-bold text-gray-text-title mb-4">
              Frequently Asked Questions
            </h1>
            <p className="text-md font-regular line-height-md text-gray-text-body">
              Find answers to common questions about our soft skills training
              programs, corporate solutions, and how Adhiz can help you grow
              professionally.
            </p>
          </div>
        </div>
        <div className="container py-16">
          <div className="grid grid-cols-12 gap-6 items-start">
            <div className="sm:col-span-4 col-span-12">
              <div className="p-6 bg-gray-subtle">
                <h6 className="text-md font-medium text-gray-text-title mb-5">
                  Categories
                </h6>
                <ul className="flex flex-col gap-2">
                  {/* {FAQCategories.map((item) => ( 
                    <li
                      className="px-2 py-3 bg-secondary-color text-sm font-medium cursor-pointer text-secondary-text-negative"
                       key={item.id}
                    >
                      {item.title} 
                    </li>
                  ))} */}
                  <li className='px-2 py-3 bg-secondary-color text-sm font-medium cursor-pointer text-secondary-text-negative'>Getting Started</li>
                           <li className='px-2 py-3 text-sm font-medium cursor-pointer text-gray-text-body'>Training Programs</li>
                           <li className='px-2 py-3 text-sm font-medium cursor-pointer text-gray-text-body'>Corporate Solutions</li>
                           <li className='px-2 py-3 text-sm font-medium cursor-pointer text-gray-text-body'>Billing & Pricing</li>
                           <li className='px-2 py-3 text-sm font-medium cursor-pointer text-gray-text-body'>Technical Support</li>
                </ul>
              </div>
            </div>
            <div className="sm:col-span-8 col-span-12">
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <h4 className="font-poppins font-semibold text-gray-text-title text-xl line-height-xl">
                    Getting Started
                  </h4>
                  <p className="text-xs font-regular text-gray-text-body">
                    <span>5</span> Questions about getting started
                  </p>
                </div>
                <div className="accordion">
                    <div className="accordion-item border border-gray-border bg-gray-subtle mb-2 p-4 flex flex-col gap-4 " >
                      <button
                        className="accordion-button w-full text-left focus:outline-none  transition-colors duration-200 flex justify-between items-center">
                        <span className="font-medium text-sm  text-gray-text-body font-poppins ">
                          How do I create an account?
                        </span>
                        <span className="text-xl text-black "> 
                           <Icon icon="ic:round-minus"  className="text-lg text-black" />
                        </span>
                      </button>
                        <div className="accordion-content text-start text-sm font-regular line-height-sm text-gray-text-body">
                           Handle performance reviews, difficult conversations, and team motivation with confidence. Balance results with morale while managing diverse individuals effectively.
                        </div>
                    </div>
                    <div className="accordion-item border border-gray-border bg-gray-subtle mb-2 p-4 flex flex-col gap-4 " >
                      <button
                        className="accordion-button w-full text-left focus:outline-none  transition-colors duration-200 flex justify-between items-center">
                        <span className="font-medium text-sm  text-gray-text-body font-poppins ">
                         Do I need any experience before enrolling?
                        </span>
                        <span className="text-xl text-black "> 
                           <Icon icon="ic:round-plus"  className="text-lg text-black" />
                        </span>
                      </button>
                    </div>
                    <div className="accordion-item border border-gray-border bg-gray-subtle mb-2 p-4 flex flex-col gap-4 " >
                      <button
                        className="accordion-button w-full text-left focus:outline-none  transition-colors duration-200 flex justify-between items-center">
                        <span className="font-medium text-sm  text-gray-text-body font-poppins ">
                         Where do I visit for counselling?
                        </span>
                        <span className="text-xl text-black "> 
                           <Icon icon="ic:round-plus"  className="text-lg text-black" />
                        </span>
                      </button>
                    </div>
                    <div className="accordion-item border border-gray-border bg-gray-subtle mb-2 p-4 flex flex-col gap-4 " >
                      <button
                        className="accordion-button w-full text-left focus:outline-none  transition-colors duration-200 flex justify-between items-center">
                        <span className="font-medium text-sm  text-gray-text-body font-poppins ">
                         What time is the best time to visit?
                        </span>
                        <span className="text-xl text-black "> 
                           <Icon icon="ic:round-plus"  className="text-lg text-black" />
                        </span>
                      </button>
                    </div>
                     <div className="accordion-item border border-gray-border bg-gray-subtle mb-2 p-4 flex flex-col gap-4 " >
                      <button
                        className="accordion-button w-full text-left focus:outline-none  transition-colors duration-200 flex justify-between items-center">
                        <span className="font-medium text-sm  text-gray-text-body font-poppins ">
                         How do I prepare myself for the future courses?
                        </span>
                        <span className="text-xl text-black "> 
                           <Icon icon="ic:round-plus"  className="text-lg text-black" />
                        </span>
                      </button>
                    </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* still need help */}
        <div className="py-16 px-4 sm:px-0 bg-gray-subtle">
          <div className="flex flex-col gap-12">
            <div className="max-w-206 mx-auto">
              <div className="mb-6 text-center">
                 <h5 className="text-xl font-bold font-poppins text-gray-text-title mb-4">Still need help?</h5>
                 <p className="text-md font-regular text-gray-text-body line-height-md">Everything we do is guided by our core mission, vision, and values that shape how we serve our clients and community.</p>
              </div>
              <div className="flex flex-wrap sm:flex-row flex-col items-center md:gap-24 gap-6">
                <div className="text-center flex items-center justify-center flex-col">
                    <div className="h-11 w-11 mb-2 p-2.5 bg-primary-color flex items-center justify-center text-xl text-gray-text-negative"><Icon icon="ic:baseline-call"></Icon> </div>
                    <h6 className="font-poppins text-md font-semibold text-gray-text-title"> Phone Support</h6>
                    <div className="mt-2">
                        <a href="tel:+977-9841002000" className="text-sm font-regular text-gray-text-body mb-0.5">+977-9841002000</a>
                        <p className="text-xs font-regular text-gray-text-subtitle line-height-xs">Sun-Fri 06:30AM-06:00PM </p>
                    </div>
                </div>
                <div className="text-center flex items-center justify-center flex-col">
                    <div className="h-11 w-11 mb-2 p-2.5 bg-primary-color flex items-center justify-center text-xl text-gray-text-negative"><Icon icon="ic:round-email"></Icon> </div>
                    <h6 className="font-poppins text-md font-semibold text-gray-text-title"> Phone Support</h6>
                    <div className="mt-2">
                        <a href="maleto:support@adhiz.com" className="text-sm font-regular text-gray-text-body mb-0.5">support@adhiz.com</a>
                        <p className="text-xs font-regular text-gray-text-subtitle line-height-xs">Response within 2 hours</p>
                    </div>
                </div>
                <div className="text-center flex items-center justify-center flex-col">
                    <div className="h-11 w-11 mb-2 p-2.5 bg-primary-color flex items-center justify-center text-xl text-gray-text-negative"><Icon icon="healthicons:communication"></Icon> </div>
                    <h6 className="font-poppins text-md font-semibold text-gray-text-title"> Live Chat</h6>
                    <div className="mt-2">
                        <a href="maleto:support@adhiz.com" className="text-sm font-regular text-gray-text-body mb-0.5">Available 24/7</a>
                        <p className="text-xs font-regular text-gray-text-subtitle line-height-xs">Immediate Response</p>
                    </div>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-center gap-6">
                <a href="#callus" className="flex items-center gap-2 px-3 py-4 text-sm font-medium text-white bg-[#2F2F9E]"><Icon icon="ic:baseline-call" className="text-sm"></Icon> Call Us Now</a>
                <a href="#livechat" className="flex items-center gap-2 px-3 py-4 text-sm font-medium text-white bg-green-600"><Icon icon="healthicons:communication" className="text-sm"></Icon> Start Live Chat</a>
            </div>
          </div>
        </div>

      </section>
    </>
  );
};

export default FAQ;
