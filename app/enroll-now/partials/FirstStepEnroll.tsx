import Button from "@/app/component/ui/button";
import {
  ButtonComponent,
  TextInputComponent,
} from "@/components/ui/form/FormField";
import { Icon } from "@iconify/react";

const FirstStepEnroll = () => {
  return (
    <>
      <section>
        <div className="py-16 container font-dmSans">
          <div className="mb-8 max-w-185 mx-auto">
            <div className="flex items-center justify-center">
              <ul className="inline-flex items-center gap-30 justify-center relative nav-pills">
                <li className="flex items-center gap-2 bg-white nav-pill active z-2 px-2 py-4">
                  <div className="h-8 w-8 bg-primary-subtle rounded-full flex text-xs items-center justify-center text-gray-text-body font-bold ">
                    1
                  </div>
                  <p className="font-medium text-xs ">Personal Details</p>
                </li>
                <li className="flex items-center gap-2  bg-white nav-pill  z-2 px-2 py-4">
                  <div className="h-8 w-8 bg-primary-subtle rounded-full flex text-xs items-center justify-center text-gray-text-body font-bold ">
                    2
                  </div>
                  <p className="font-medium text-xs text-gray-text-">
                    Personal Details
                  </p>
                </li>
                <li className="flex items-center gap-2 bg-white nav-pill  z-2 px-2 py-4">
                  <div className="h-8 w-8 bg-primary-subtle rounded-full flex text-xs items-center justify-center text-gray-text-body font-bold ">
                    3
                  </div>
                  <p className="font-medium text-xs ">Personal Details</p>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-6 items-start ">
            <div className="flex-1">
              <form className="flex flex-col gap-6 ">
                <div className=" flex flex-col gap-4 max-w-153">
                  <div className="flex items-center justify-between">
                    <h5 className="text-sm font-medium text-gray-text-title">
                      Course Selection <span className="text-error">*</span>
                    </h5>
                    <button className="underline text-blue-400 font-xs font-medium cursor-pointer">
                      Choose a Course
                    </button>
                  </div>
                  <div className="p-4 flex gap-2 items-center bg-blue-50 justify-between">
                    <div className="flex flex-col gap-1">
                      <h6 className="text-sm font-semibold text-primary-title font-poppins">
                        Leadership and Management
                      </h6>
                      <p className="flex items-center gap-1 text-gray-text-subtitle text-xs font-medium">
                        <Icon icon="bx:calendar"></Icon>
                        <span>Starts</span>12 August, 2025
                      </p>
                    </div>
                    <button className="underline cursor-pointer text-error text-vxs font-regular ">
                      remove
                    </button>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <h5 className="text-sm font-medium text-gray-text-title">
                    Choose your Learning Format{" "}
                    <span className="text-error">*</span>
                  </h5>
                  <div className="flex flex-wrap gap-6 ">
                    <div className="p-4 border-2 inline-flex flex-col gap-2 border-blue-300 bg-[#E8E9F780] w-73.5 rounded-lg ">
                      <div className="flex justify-between">
                        <div className="flex items-center gap-2">
                          <div className="h-9.5 w-9.5 rounded-full flex items-center justify-center bg-primary-subtle">
                            <Icon
                              icon="fa6-solid:computer"
                              className="text-primary-color"
                            ></Icon>
                          </div>
                          <div>
                            <h6 className="text-sm font-medium text-primary-text-body">
                              Live Online Learning
                            </h6>
                            <p className="text-xs font-regular text-primary-subtitle">
                              Learn from anywhere
                            </p>
                          </div>
                        </div>
                        <input
                          type="radio"
                          name="learning"
                          value="online"
                          className="w-4.5 h-4.5 p-1 accent-blue-400 "
                        />
                      </div>
                      <ul className="flex flex-col gap-1">
                        <li className="flex items-center gap-1 text-vxs font-regular text-gray-text-body">
                          <Icon
                            icon="mingcute:check-line"
                            className="text-green-700"
                          ></Icon>
                          Interactive virtual sessions
                        </li>
                        <li className="flex items-center gap-1 text-vxs font-regular text-gray-text-body">
                          <Icon
                            icon="mingcute:check-line"
                            className="text-green-700"
                          ></Icon>
                          Attend from anywhere
                        </li>
                        <li className="flex items-center gap-1 text-vxs font-regular text-gray-text-body">
                          <Icon
                            icon="mingcute:check-line"
                            className="text-green-700"
                          ></Icon>
                          Hands-on practical sessions
                        </li>
                      </ul>
                    </div>
                    <div className="p-4 border-2 border-primary-border inline-flex flex-col gap-2  bg-[#E8E9F780] w-73.5 rounded-lg ">
                      <div className="flex justify-between">
                        <div className="flex items-center gap-2">
                          <div className="h-9.5 w-9.5 rounded-full flex items-center justify-center bg-primary-subtle">
                            <Icon
                              icon="ph:building-fill"
                              className="text-primary-color"
                            ></Icon>
                          </div>
                          <div>
                            <h6 className="text-sm font-medium text-primary-text-body">
                              In-Person Learning
                            </h6>
                            <p className="text-xs font-regular text-primary-subtitle">
                              Learn from anywhere
                            </p>
                          </div>
                        </div>
                        <input
                          type="radio"
                          name="learning"
                          value="in-person"
                          className="w-4.5 h-4.5 p-1 accent-blue-400 "
                        />
                      </div>
                      <ul className="flex flex-col gap-1">
                        <li className="flex items-center gap-1 text-vxs font-regular text-gray-text-body">
                          <Icon
                            icon="mingcute:check-line"
                            className="text-green-700"
                          ></Icon>
                          Face-to-Face Interaction
                        </li>
                        <li className="flex items-center gap-1 text-vxs font-regular text-gray-text-body">
                          <Icon
                            icon="mingcute:check-line"
                            className="text-green-700"
                          ></Icon>
                          Networking Opportunities
                        </li>
                        <li className="flex items-center gap-1 text-vxs font-regular text-gray-text-body">
                          <Icon
                            icon="mingcute:check-line"
                            className="text-green-700"
                          ></Icon>
                          Hands-on practical sessions
                        </li>
                      </ul>
                    </div>
                    <div className="grid w-full grid-cols-2 gap-6">
                      <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium text-gray-text-title mb-2">
                          Full Name <span className="text-error">*</span>
                        </label>
                        <TextInputComponent
                          control={null}
                          name="username"
                          type="text"
                          placeholder="Your Name"
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium text-gray-text-title mb-2">
                          {" "}
                          Email Address <span className="text-error">*</span>
                        </label>
                        <TextInputComponent
                          control={null}
                          name="email"
                          type="email"
                          placeholder="Your Email"
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium text-gray-text-title">
                          Phone Number <span className="text-error">*</span>
                        </label>
                        <TextInputComponent
                          control={null}
                          name="phone"
                          type="text"
                          placeholder="Your Number"
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium text-gray-text-title ">
                          {" "}
                          Address <span className="text-error">*</span>
                        </label>
                        <TextInputComponent
                          control={null}
                          name="address"
                          type="text"
                          placeholder="Your Address"
                        />
                      </div>
                    </div>
                    <ButtonComponent type="submit" className="text-sm text-[#f6f6f9]">
                      {`Continue`}
                    </ButtonComponent>
                  </div>
                </div>
              </form>
            </div>
            <div className="p-6 bg-green-50 border border-green-200 ">
              <div className="flex flex-col gap-2">
                <h6 className="text-sm font-regular font-poppins text-green-800">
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
      </section>
    </>
  );
};

export default FirstStepEnroll;
