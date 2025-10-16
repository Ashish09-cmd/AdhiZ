import React from "react";
import { GoArrowRight } from "react-icons/go";

const CourseSkills = () => {
  return (
    <>
      <section className="bg-gray-subtle font-dmSans">
        <div className="container py-64">
          <div>
            <div className="text-center mb-8">
              <p className="font-dmSans font-medium text-sm line-height-sm text-primary-text-body mb-2">
                Train Your Skills
              </p>
              <h2 className="font-poppins font-bold text-2xl line-height-2xl text-primary-title">
                Gain New Skills and Achieve Your Goals
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 mb-4  md:grid-cols-3 gap-6 ">
              <div className="shadow-md p-6 bg-blue-50 box-shadow">
                <h5 className="font-semibold text-lg font-poppins text-primary-title mb-4">Communication Skill</h5>
                <p className="mb-6 text-sm font-regular line-height-sm text-[#242434] line-clamp-3">
                  Lorem ipsum dolor sit amet consectetur. Varius morbi
                  adipiscing duis ultricies nunc scelerisque mattis convallis.
                  
                </p>
                <div>
                  <a href="#learnMore"  className="text-xs font-medium font-dmSans text-[#6E6E79] flex items-center gap-2">
                    Learn More 
                    <GoArrowRight className="text-sm" />
                  </a>
                </div>
              </div>
              <div className="shadow-md p-6 bg-green-50 box-shadow">
                <h5 className="font-semibold text-lg font-poppins text-primary-title mb-4">Personal Development</h5>
                <p className="mb-6 text-sm font-regular line-height-sm text-[#242434] line-clamp-3 ">
                  Lorem ipsum dolor sit amet consectetur. Varius morbi
                  adipiscing duis ultricies nunc scelerisque mattis convallis.
                </p>
                <div>
                  <a href="#learnMore"  className="text-xs font-medium font-dmSans text-[#6E6E79] flex items-center gap-2">
                    Learn More 
                    <GoArrowRight className="text-sm" />
                  </a>
                </div>
              </div>
              <div className="shadow-md p-6 bg-error-50 box-shadow">
                <h5 className="font-semibold text-lg font-poppins text-primary-title mb-4">Leadership and Mangement</h5>
                <p className="mb-6 text-sm font-regular line-height-sm text-[#242434] line-clamp-3">
                  Lorem ipsum dolor sit amet consectetur. Varius morbi
                  adipiscing duis ultricies nunc scelerisque mattis convallis.
                </p>
                <div>
                  <a href="#learnMore"  className="text-xs font-medium font-dmSans text-[#6E6E79] flex items-center gap-2">
                    Learn More 
                    <GoArrowRight className="text-sm" />
                  </a>
                </div>
              </div>
            </div>
            <div className="mt-12 text-center">
              <a
                href="#courseskills"
                className="text-sm font-medium font-dmSans px-6 text-[#25256B]  py-4 border border-[#25256B]"
              >
                EXPLORE COURSES BY SKILL
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default CourseSkills;
