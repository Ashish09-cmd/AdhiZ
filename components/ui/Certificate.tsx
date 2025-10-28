import { Icon } from "@iconify/react";
import React from "react";

const Certificate = () => {
  return (
    <>
      <section className="font-dmSans">
        <div className="max-w-[1036px] mx-auto py-12">
          <div className="flex flex-col sm:flex-row  gap-6 ">
            <div className="w-100 rounded-lg bg-gray-100 flex justify-center items-center">
              <div className="h-23  w-38">
              <img src="/assets/Certificate.png" alt=""/>
              </div>
            </div>
            <div className="flex-1 flex flex-col ">
              <h4 className="font-bold text-black font-poppins text-lg mb-[18px]">About the Certificate</h4>
              <p className="text-sm font-regular line-height-sm text-gray-text-body mb-[18px]">
                Upon successful completion, you'll receive a certificate of
                achievement recognizing your mastery of essential leadership
                competencies. This credential validates your skills in coaching,
                people management, delegation, strategic thinking, and change
                management—demonstrating your readiness to lead teams and drive
                organizational success.
              </p>
              <a href="#" className="flex items-center gap-2 text-xs font-bold text-blue-400">Verify Certificate <Icon height={16} width={16} icon="material-symbols:arrow-right-alt-rounded"></Icon></a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Certificate;
