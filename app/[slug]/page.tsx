"use client";
import { useParams } from "next/navigation";
import React from "react";
import { GoArrowRight } from "react-icons/go";
import { CoursesData, Tailored } from "../data/api";
import { Icon } from "@iconify/react";
import TailoredLearner from "../component/TailoredLearner";
import Certificate from "@/components/ui/Certificate";
import FAQ from "@/components/ui/FAQ";
import CurriculumSection from "./partials/Curriculum";
import MeetYourInstructor from "./partials/MeetYourInstructor";



const CourseDetail = () => {
  const params = useParams();
  const slug = params.slug;

  // Find the course that matches the slug
  const course = CoursesData.find((c) => c.slug === slug);
  console.log(course);

  return (
    <>
      <section className="course-detail-section font-dmSans">
        <div className="course-banner-wrapper bg-primary-color relative">
          <div className="container">
            <div className="flex flex-col sm:flex-row">
              <div className="flex-1 py-64">
                <div className="py-1 px-2 mb-2 bg-green-50 inline-block text-xs font-bold uppercase">
                  course
                </div>
                <h1 className="text-4xl mb-4 font-bold font-poppins line-height-4xl text-white">
                  {/* Advanced Leadership */}
                  {course?.title}
                </h1>
                <ul className="flex items-center mb-4 gap-6">
                  <li className="text-xs font-regular text-white uppercase flex items-center gap-2 ">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width={14}
                      height={14}
                      viewBox="0 0 24 24"
                    >
                      <path
                        fill="currentColor"
                        d="M12 1.75A10.25 10.25 0 1 0 22.25 12A10.26 10.26 0 0 0 12 1.75m3.88 14.13a1 1 0 0 1-.71.3a1 1 0 0 1-.7-.3l-3.46-3.46V5.68a1 1 0 1 1 2 0v5.92l2.87 2.87a1 1 0 0 1 0 1.41"
                      ></path>
                    </svg>
                    {/* 2 weeks  */}
                    <span>{course?.duration}</span> weeks
                  </li>
                  <li className="text-xs font-regular text-white uppercase flex items-center gap-2 ">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width={18}
                      height={14}
                      viewBox="0 0 576 512"
                    >
                      <path
                        fill="currentColor"
                        d="M348.8 32C340.7 46.1 336 62.5 336 80v16H64v224h272v64H64c-35.3 0-64-28.7-64-64V96c0-35.3 28.7-64 64-64zM336 432c0 17.5 4.7 33.9 12.8 48H120c-13.3 0-24-10.7-24-24s10.7-24 24-24zm96-400h96c26.5 0 48 21.5 48 48v352c0 26.5-21.5 48-48 48h-96c-26.5 0-48-21.5-48-48V80c0-26.5 21.5-48 48-48m24 64c-13.3 0-24 10.7-24 24s10.7 24 24 24h48c13.3 0 24-10.7 24-24s-10.7-24-24-24zm0 96c-13.3 0-24 10.7-24 24s10.7 24 24 24h48c13.3 0 24-10.7 24-24s-10.7-24-24-24zm56 144a32 32 0 1 0-64 0a32 32 0 1 0 64 0"
                      ></path>
                    </svg>
                    in person & live online classes
                  </li>
                </ul>
                <p className="text-md font-regular line-height-md  text-blue-50">
                  {/* Lorem ipsum dolor sit amet consectetur. Augue lorem elite mi
                  at lectus in dui. */}
                  {course?.description}
                </p>
                <div className="flex items-center gap-6 mt-8">
                  <a
                    href="#jointhiscourse"
                    className="py-3 px-4 bg-white flex items-center gap-2 font-medium text-sm text-blue-900 capitalize"
                  >
                    Join This Course <GoArrowRight className="text-sm" />
                  </a>
                  <a
                    href="#inquirenow"
                    className="text-sm font-medium text-blue-50 underline"
                  >
                    Inquire Now
                  </a>
                </div>
              </div>
              <div className="flex-1 ">
                <div className="banner-image absolute right-0 h-full ">
                  <div className="image-box h-full w-full">
                    <div className="overlay"></div>
                    <img
                      className="h-full w-full"
                      src="./assets/course-detail-banner.png"
                      alt=""
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="course-overview-section bg-white">
          <div className="container py-12">
            <div className="course-overview-section-wrapper">
              <h2 className="font-bold text-2xl text-gray-text-title line-height-2xl font-poppins mb-2">
                Course Overview
              </h2>
              <div className="flex flex-col md:flex-row gap-6">
                <div className="max-w-718">
                  <h3 className="font-poppins font-semibold text-lg text-gray-text-title mb-2">
                    About this Course
                  </h3>
                  <p className="text-sm font-regular line-height-sm text-gray-text-body">
                    Lorem ipsum dolor sit amet consectetur. Egestas tristique
                    pharetra metus velit est erat sed. Mattis sollicitudin
                    sociis mauris sit eu orci. Sed id sit nunc platea egestas
                    faucibus dignissim elit nunc. Id eget enim proin euismod et
                    in lorem turpis. Et viverra nunc nunc vel est adipiscing ac.
                    Sagittis ac sit vestibulum scelerisque tincidunt convallis
                    massa placerat tellus. Metus pellentesque nullam sit
                    volutpat quis lectus venenatis risus. Malesuada erat ut sit
                    ipsum lorem vel iaculis duis et.
                  </p>
                </div>
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col gap-4">
                    <h4 className="font-semibold text-lg text-gray-text-title line-height-lg font-poppins">
                      Key Features
                    </h4>
                    <p className="text-sm font-regular text-gray-text-body line-height-sm">
                      We offer exclusive services to our students.
                    </p>
                  </div>
                  <ul className="grid sm:grid-cols-2 gap-y-2 gap-x-6 ">
                    <li className="flex items-center text-xs text-gray-text-body">
                      <Icon
                        icon="material-symbols:check-circle-rounded"
                        height={20}
                        width={20}
                        className="text-lg text-green-600 me-1"
                      />
                      30+ Hours of Blended Learning
                    </li>
                    <li className="flex items-center text-xs text-gray-text-body">
                      <Icon
                        icon="material-symbols:check-circle-rounded"
                        height={20}
                        width={20}
                        className="text-lg text-green-600 me-1"
                      />
                      Live Online Classes on demand.
                    </li>
                    <li className="flex items-center text-xs text-gray-text-body">
                      <Icon
                        icon="material-symbols:check-circle-rounded"
                        height={20}
                        width={20}
                        className="text-lg text-green-600 me-1"
                      />
                      Taught by Leaders in the Industry.
                    </li>
                    <li className="flex items-center text-xs text-gray-text-body">
                      <Icon
                        icon="material-symbols:check-circle-rounded"
                        height={20}
                        width={20}
                        className="text-lg text-green-600 me-1"
                      />
                      Interactive learning and project.
                    </li>
                    <li className="flex items-center text-xs text-gray-text-body">
                      <Icon
                        icon="material-symbols:check-circle-rounded"
                        height={20}
                        width={20}
                        className="text-lg text-green-600 me-1"
                      />
                      Taught by Leaders in the Industry.
                    </li>
                    <li className="flex items-center text-xs text-gray-text-body">
                      <Icon
                        icon="material-symbols:check-circle-rounded"
                        height={20}
                        width={20}
                        className="text-lg text-green-600 me-1"
                      />
                      Interactive learning and project.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
        <CurriculumSection/>
        <MeetYourInstructor/>
        <div className="bg-gray-50">
        <TailoredLearner/>
        </div>
        <Certificate/>
        <FAQ/>
      </section>
    </>
  );
};

export default CourseDetail;
