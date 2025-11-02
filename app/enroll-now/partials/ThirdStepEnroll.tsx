import { Icon } from "@iconify/react";
import React from "react";

const ThirdStepEnroll = () => {
  return (
    <>
      <section className="font-dmSans">
        <div className="py-16 container">
          <div className="mb-8 max-w-185 mx-auto">
            <div className="flex items-center justify-center">
              <ul className="inline-flex items-center gap-30 justify-center relative nav-pills">
                <li className="flex items-center gap-2 bg-white nav-pill active z-2 px-2 py-4">
                  <div className="h-8 w-8 bg-primary-subtle pill-number rounded-full flex text-xs items-center justify-center text-gray-text-body font-bold ">
                    <Icon icon="mingcute:check-line"></Icon>
                    <span className="hidden">1</span>
                  </div>
                  <p className="font-medium text-xs ">Personal Details</p>
                </li>
                <li className="flex items-center gap-2 active  bg-white nav-pill  z-2 px-2 py-4">
                  <div className="h-8 w-8 pill-number bg-primary-subtle rounded-full flex text-xs items-center justify-center text-gray-text-body font-bold ">
                    <Icon icon="mingcute:check-line"></Icon>
                    <span className="hidden">2</span>
                  </div>
                  <p className="font-medium text-xs text-gray-text-">
                    Personal Details
                  </p>
                </li>
                <li className="flex items-center gap-2 active bg-white nav-pill  z-2 px-2 py-4">
                  <div className="h-8 w-8 pill-number bg-primary-subtle rounded-full flex text-xs items-center justify-center text-gray-text-body font-bold ">
                    <Icon icon="mingcute:check-line"></Icon>
                    <span className="hidden">3</span>
                  </div>
                  <p className="font-medium text-xs ">Personal Details</p>
                </li>
              </ul>
            </div>
          </div>
            <div className="max-w-175 mx-auto mt-8 flex flex-col gap-6">
              <div className="flex justify-center h-73 ">
                <img
                  src="/assets/thankyouInquiry.png"
                  alt=""
                  className="h-full w-auto object-cover"
                />
              </div>
              <div className="text-center">
                  <h5 className="mb-4 font-bold text-md text-gray-text-title font-poppins ">Welcome Aboard! </h5>
                  <p className="text-md font-regular text-gray-text-body line-height-md">
                    We've received your inquiry and we're excited to help you on
                    your learning journey.
                  </p>
                  <br />
                  <p className="text-md font-regular text-gray-text-body line-height-md">
                    Our team will get back to you soon. Need a faster response?
                    Connect with us on social media – we're always active and
                    ready to answer your questions!
                  </p>
              </div>
              <a href={'/'} className="flex justify-center items-center font-medium gap-2 text-blue-400 text-sm "><Icon icon="material-symbols-light:home" className="text-lg"></Icon>Go to Home Page</a>
            </div>
        </div>
      </section>
    </>
  );
};

export default ThirdStepEnroll;
