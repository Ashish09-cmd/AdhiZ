import React from "react";
import Button from "../ui/button";
import FooterList from "./partials/FooterList";

const Footer = () => {
  return (
    <>
      <footer className="footer-section">
        <div className="bg-gray-900 ">
          <div className="container section-padding">
            <div className="flex flex-wrap items-center justify-between">
              <div className="footer-content">
                <h3 className="font-poppins  font-semibold text-xl text-white mb-2">
                  Ready to build your soft skills?
                </h3>
                <p className="text-xs font-dmSans text-gray-200 font-regular line-height-lg">
                  Subscribe to get our latest blogs, announcements and updates
                  on courses and other things.
                </p>
              </div>
              <div>
                <form className="flex items-center flex-wrap gap-2 font-dmSans ">
                  <div className="flex flex-wrap items-center gap-1 ">
                    <div className="input-wrapper">
                      <input
                        type="text"
                        placeholder="First Name..."
                        className="w-full px-4 py-2 bg-white border border-solid text-sm font-regular  border-primary-border placeholder-gray-600 focus:outline-none"
                      />
                    </div>
                    <div className="input-wrapper">
                      <input
                        type="email"
                        placeholder="Email Address..."
                        className="w-full px-4 py-2 bg-white border border-solid text-sm font-regular  border-primary-border placeholder-gray-600 focus:outline-none"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="bg-secondary-color px-4 py-2 cursor-pointer text-green-50 font-medium text-sm "
                  >
                    SUBSCRIBE
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
        <FooterList/>
      </footer>
    </>
  );
};

export default Footer;
