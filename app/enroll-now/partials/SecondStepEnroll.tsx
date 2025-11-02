import { TextInputComponent } from "@/components/ui/form/FormField";
import { Icon } from "@iconify/react";

const SecondStepEnroll = () => {
  return (
    <section className="font-dmSans">
      <div className="py-16 container font-dmSans">
        <div className="mb-8 max-w-185 mx-auto">
          <div className="flex items-center justify-center">
            <ul className="inline-flex items-center gap-30 justify-center relative nav-pills">
              <li className="flex items-center gap-2 bg-white nav-pill active z-2 px-2 py-4">
                <div className="h-8 w-8 bg-primary-subtle pill-number rounded-full flex text-xs items-center justify-center text-gray-text-body font-bold ">
                  <Icon icon="mingcute:check-line"></Icon>
                </div>
                <p className="font-medium text-xs ">Personal Details</p>
              </li>
              <li className="flex items-center gap-2  bg-white nav-pill  z-2 px-2 py-4">
                <div className="h-8 w-8 pill-number bg-primary-subtle rounded-full flex text-xs items-center justify-center text-gray-text-body font-bold ">
                  2
                </div>
                <p className="font-medium text-xs text-gray-text-">
                  Personal Details
                </p>
              </li>
              <li className="flex items-center gap-2 bg-white nav-pill  z-2 px-2 py-4">
                <div className="h-8 w-8 pill-number bg-primary-subtle rounded-full flex text-xs items-center justify-center text-gray-text-body font-bold ">
                  3
                </div>
                <p className="font-medium text-xs ">Personal Details</p>
              </li>
            </ul>
          </div>
        </div>
        <div className="grid md:grid-cols-12 grid-cols-1 gap-6 items-start">
          <div className="col-span-8">
            <form>
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-4">
                  <h5 className="font-poppins font-sm font-semibold text-gray-text-title capitalize">
                    {" "}
                    Payment Method Selection{" "}
                    <span className="text-error">*</span>
                  </h5>
                  <div className="flex flex-col gap-4">
                    {/* online-payment */}
                    <div className="flex flex-col gap-2">
                      <h6 className="font-sm font-medium text-gray-text-title">
                        Online Payment
                      </h6>
                      <div className="flex items-center gap-4">
                        <label className="flex gap-1 items-center">
                          <input
                            type="radio"
                            name="online"
                            value="esewa"
                            className="w-4.5 h-4.5 p-1 accent-blue-400"
                          />
                          <div className=" h-12 p-2 border border-primary-border-darker flex rounded-sm items-center justify-center">
                            <img src="/assets/esewa.png" alt="" />
                          </div>
                        </label>
                        <label className="flex gap-1 items-center">
                          <input
                            type="radio"
                            name="online"
                            value="conntect-ips"
                            className="w-4.5 h-4.5 p-1 accent-blue-400"
                          />
                          <div className=" h-12 p-2 border border-primary-border-darker  flex rounded-sm items-center justify-center">
                            <img src="/assets/connect-ips.png" alt="" />
                          </div>
                        </label>
                        <label className="flex gap-1 items-center">
                          <input
                            type="radio"
                            name="online"
                            value="Khalti"
                            className="w-4.5 h-4.5 p-1 accent-blue-400"
                          />
                          <div className=" h-12 p-2 border border-primary-border-darker rounded-sm flex items-center justify-center ">
                            <img src="/assets/imepay.png" alt="" />
                          </div>
                        </label>
                      </div>
                    </div>
                    {/* Offline Payment */}
                    <div className="flex flex-col gap-2">
                      <h6 className="font-sm font-medium text-gray-text-title">
                        Offline Payment
                      </h6>
                      <div className="flex items-center gap-4">
                        <label className="flex gap-1 items-center">
                          <input
                            type="radio"
                            name="offline"
                            value="esewa"
                            className="w-4.5 h-4.5 p-1 accent-blue-400"
                          />
                          <div className=" h-12 p-2 border border-primary-border-darker flex rounded-sm items-center justify-center">
                            <img src="/assets/fonepay.png" alt="" />
                          </div>
                        </label>
                        <label className="flex gap-1 items-center">
                          <input
                            type="radio"
                            name="offline"
                            value="conntect-ips"
                            className="w-4.5 h-4.5 p-1 accent-blue-400"
                          />
                          <div className=" h-12 p-2 border border-primary-border-darker flex rounded-sm items-center justify-center">
                            <img src="/assets/bank-transfer.png" alt="" />
                          </div>
                        </label>
                        <label className="flex gap-1 items-center">
                          <input
                            type="radio"
                            name="offline"
                            value="Khalti"
                            className="w-4.5 h-4.5 p-1 accent-blue-400"
                          />
                          <div className=" h-12 p-2 border border-primary-border-darker rounded-sm flex items-center justify-center ">
                            <img src="/assets/other.png" alt="" />
                          </div>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Amount */}
                <div>
                  <label className="font-medium text-sm text-gray-text-title mb-2 block">
                    Amount<span className="text-red-500"> *</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Enter amount"
                    className="w-100 border border-gray-300 p-3 rounded focus:outline-none"
                  />
                </div>
                <div>
                  <label className="font-medium text-sm text-gray-text-title mb-2 block">
                    Remarks
                  </label>
                  <textarea
                    placeholder="Enter remarks"
                    className="w-100 border border-gray-300 p-3 rounded focus:outline-none "
                    rows={4}
                  ></textarea>
                </div>
                <div className="flex gap-4">
                  <button
                    type="button"
                    className="px-4 py-3 border border-error-border-lighter  text-error-text-lighter cursor-pointer font-medium text-sm"
                  >
                    Go Back
                  </button>
                  <button
                    type="submit"
                    className="px-8 py-3 bg-[#2F2F9E] cursor-pointer text-sm font-medium  text-[#f6f6f9] "
                  >
                    Pay and Enroll
                  </button>
                </div>
              </div>
            </form>
          </div>
          <div className="col-span-4">
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-4 p-6 border border-gray-border-darker bg-gray-subtle">
                <div className="flex justify-between items-center">
                  <h5 className="font-poppins text-sm font-semibold text-gray-text-title">
                    Enrollment Summary
                  </h5>
                  <button className="underline text-xs font-medium text-blue-400">
                    Change Details
                  </button>
                </div>
                <div className="pb-4 border-b border-gray-border-darker">
                  <h6 className="text-sm font-medium text-gray-text-title mb-1">
                    Leadership and Management
                  </h6>
                  <p className="flex items-center gap-1 text-xm font-medium text-gray-text-body ">
                    <Icon icon="bx:calendar"></Icon>Starts 12 August, 2025
                  </p>
                </div>
                <div className="pb-4 border-b border-gray-border-darker">
                  <p className="flex items-center gap-2 text-sm font-medium text-gray-text-body ">
                    <Icon icon="fa6-solid:computer"></Icon>Live Online Classes
                  </p>
                </div>
                <div className="flex flex-col gap-4">
                  <h6 className="text-sm font-bold text-gray-text-title">
                    Your Information
                  </h6>
                  <ul className="flex flex-col gap-2">
                    <li>
                      <a
                        href="#"
                        className="flex items-center gap-2 text-sm font-medium text-gray-text-body"
                      >
                        <Icon icon="tdesign:user-filled"></Icon> Ashish
                        Chaudhary
                      </a>
                    </li>
                    <li>
                      <a
                        href="emailto:ashishchaudhary@email.com"
                        className="flex items-center gap-2 text-sm font-medium text-gray-text-body"
                      >
                        <Icon icon="ic:round-email"></Icon>{" "}
                        ashishchaudhary@email.com
                      </a>
                    </li>
                    <li>
                      <a
                        href="tel:+977-9831230123"
                        className="flex items-center gap-2 text-sm font-medium text-gray-text-body"
                      >
                        <Icon icon="ic:baseline-call"></Icon> +977-9831230123
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="flex items-center gap-2 text-sm font-medium text-gray-text-body"
                      >
                        <Icon icon="typcn:location"></Icon> Tinkune, Kathmandu,
                        Nepal
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="p-6 bg-green-50 border border-green-200 ">
                <div className="flex flex-col gap-2">
                  <h6 className="text-sm font-semibold font-poppins  text-green-800">
                    Need Help?
                  </h6>
                  <p className="text-xs font-regular line-height-xs text-green-700">
                    Our Enrollment specialists are here to assist you.
                  </p>
                </div>
                <ul className="mt-4 flex flex-col gap-2">
                  <li>
                    <a
                      href="tel:+977-9841002000"
                      className="flex items-center gap-2  text-green-700 text-sm font-regular"
                    >
                      <Icon icon="ic:baseline-call"></Icon>+977-9841002000
                    </a>
                  </li>
                  <li>
                    <a
                      href="mailto:support@adhiz.com"
                      className="flex items-center gap-2 text-green-700 text-sm font-regular"
                    >
                      <Icon icon="ic:round-email"></Icon>support@adhiz.com
                    </a>
                  </li>
                  <li>
                    <a
                      href="#livechat"
                      className="flex items-center gap-2 text-green-700 text-sm font-regular"
                    >
                      <Icon icon="entypo:chat"></Icon>Live Chat Available
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SecondStepEnroll;
