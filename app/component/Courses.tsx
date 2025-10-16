import React from "react";
import { GoArrowRight } from "react-icons/go";
import { CoursesData } from "../data/api";
import Link from "next/link";
import SingleCourseGridItem from "@/components/Course/SingleCourseGridItem";
import { PrimaryLink } from "@/components/ui/Button/Button";

const Courses = () => {
  return (
    <>
      <div className="courses-section bg-gray-subtle">
        <div className="container section-padding">
            <div className="text-center mb-8">
              <p className="font-dmSans font-medium text-sm line-height-sm text-primary-text-body mb-2">
                Accelerate Your Career
              </p>
              <h2 className="font-poppins font-bold text-2xl line-height-2xl text-primary-title">
                Elevate your professional skills
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 mb-4  md:grid-cols-3 lg:grid-cols-4  gap-6 courses-card-grid">
              {CoursesData.slice(0, 4).map((course) => (
                <SingleCourseGridItem course={course} />
              ))}
            </div>
            <div className="mt-12 text-center">
              <PrimaryLink src="#allCourses">SEE ALL COURSES</PrimaryLink>
              
              <a
                href="#allCourses"
                className="text-sm font-medium font-dmSans px-6 text-[#25256B]  py-4 border border-[#25256B]"
              >
                SEE ALL COURSES
              </a>
            </div>
          </div>
        </div>
      
    </>
  );
};

export default Courses;
