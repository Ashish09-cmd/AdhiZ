import React from "react";
import { FaLocationDot } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";

const FooterList = () => {
  return (
    <>
      <div className="bg-gray-950">
        <div className="container section-padding border-b border-solid border-primary-border-darker">
          <div>
            <a href={"/"} className="footer-logo">
              <img src="./assets/f-logo.svg" alt="" />
            </a>
          </div>
          <div className="mt-6">
            <div className="grid sm:grid-cols-12  gap-6">
              <div className="col-span-5 flex flex-col gap-4 font-dmSans">
                <p className="text-sm font-regular text-gray-300 line-height-sm">
                  Lorem ipsum dolor sit amet consectetur. Elementum laoreet nisi
                  elementum gravida lorem scelerisque egestas congue in.
                </p>
                <ul className="flex flex-col gap-2">
                  <li>
                    <a
                      href="#"
                      className="flex items-center gap-2 text-gray-300 font-regular"
                    >
                      {" "}
                      <FaLocationDot className="text-sm text-gray-300 " /> Shree
                      Ganesh Marg, Subidhanagar, Tinkune, Kathmandu 44600, Nepal
                    </a>
                  </li>
                  <li className="flex items-center gap-2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width={16}
                      height={16}
                      viewBox="0 0 20 20"
                      className="text-gray-300"
                    >
                      <path
                        fill="currentColor"
                        d="M17.256 12.253c-.096-.667-.611-1.187-1.274-1.342c-2.577-.604-3.223-2.088-3.332-3.734C12.193 7.092 11.38 7 10 7s-2.193.092-2.65.177c-.109 1.646-.755 3.13-3.332 3.734c-.663.156-1.178.675-1.274 1.342l-.497 3.442C2.072 16.907 2.962 18 4.2 18h11.6c1.237 0 2.128-1.093 1.953-2.305zM10 15.492c-1.395 0-2.526-1.12-2.526-2.5s1.131-2.5 2.526-2.5s2.526 1.12 2.526 2.5s-1.132 2.5-2.526 2.5M19.95 6c-.024-1.5-3.842-3.999-9.95-4C3.891 2.001.073 4.5.05 6s.021 3.452 2.535 3.127c2.941-.381 2.76-1.408 2.76-2.876C5.345 5.227 7.737 4.98 10 4.98s4.654.247 4.655 1.271c0 1.468-.181 2.495 2.76 2.876C19.928 9.452 19.973 7.5 19.95 6"
                      ></path>
                    </svg>
                    <div className="text-sm font-regular text-gray-300 ">
                      <a href="tel:+977-1-4111849" className="text-sm font-regular text-gray-300"> +977-1-4111849</a> 
                        <span> / </span>
                      <a href="tel:+4117578" className="text-sm font-regular text-gray-300">4117578</a>
                        <span> / </span>
                      <a href="tel:+4111583" className="text-sm font-regular text-gray-300">4111583</a>
                      <span> / </span>
                      <a href="tel:+5912405" className="text-sm font-regular text-gray-300">5912405</a>
                    </div>
                  </li>
                  <li>
                    <a href="mailto:info@adhiz.com" className="text-sm text-gray-300 font-regular flex items-center gap-2">
                        <MdEmail className="text-sm"/>
                        info@adhiz.com
                    </a>
                  </li>
                </ul>
              </div>
              <div className="col-span-3">
                <h6 className="text-gray-50 font-bold text-md mb-2">Programs</h6>
                <ul className="flex flex-col gap-3">
                    <li><a href="#" className="text-sm font-regular text-gray-300">The Essentials Program</a></li>
                    <li><a href="#" className="text-sm font-regular text-gray-300">Professional Mastery</a></li>
                    <li><a href="#" className="text-sm font-regular text-gray-300">Executive Mastery</a></li>
                    <li><a href="#" className="text-sm font-regular text-gray-300">Advanced Leadership Program</a></li>
                </ul>
              </div>
              <div className="col-span-2">
                <h6 className="text-gray-50 font-bold text-md mb-2">About</h6>
                <ul className="flex flex-col gap-3">
                    <li><a href="#" className="text-sm font-regular text-gray-300">Who We Are</a></li>
                    <li><a href="#" className="text-sm font-regular text-gray-300">Our Services</a></li>
                    <li><a href="#" className="text-sm font-regular text-gray-300">Career</a></li>
                    <li><a href="#" className="text-sm font-regular text-gray-300">Contact Us</a></li>
                </ul>
              </div>
              <div className="col-span-2">
                <h6 className="text-gray-50 font-bold text-md mb-2">Resources</h6>
                <ul className="flex flex-col gap-3">
                    <li><a href="#" className="text-sm font-regular text-gray-300">Blog</a></li>
                    <li><a href="#" className="text-sm font-regular text-gray-300">FAQs</a></li>
                    <li><a href="#" className="text-sm font-regular text-gray-300">Sitemap</a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
         <div className="sub-footer">
            <div className="container py-6">
                <p className="text-center text-sm font-regular text-gray-500 ">Copyright © 2025. Adhiz Pvt. Ltd. or its affiliate(s). All rights reserved.</p>
            </div>
         </div>
      </div>
    </>
  );
};

export default FooterList;
