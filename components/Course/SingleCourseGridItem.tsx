import Image from "next/image"
import Link from "next/link"
import { GoArrowRight } from "react-icons/go"

export interface ISingleCourseItem{
    id: number,
    title:string,
    slug:string,
    images:string,
    duration:string,
    description:string
}

export default function SingleCourseGridItem({course}: Readonly<{course: ISingleCourseItem}>){
    return(<>
    <div className="shadow-md courses-card" key={course.id}>
                  <div className="image-wrapper relative">
                    <img src={course.images} alt="" />
                    <div className="absolute top-0 left-0 bg-[#242767ba]  w-full p-1 ">
                      <ul className="flex items-center justify-center gap-[10px]">
                        <li className="text-vsx font-regular font-dmSans text-primary-text-negative flex items-center gap-1">
                          <Image alt="person-icon" src={'/icons/person.svg'} width={24} height={24} className="size-8" />
                          In Person
                        </li>
                        <li className="text-vsx font-regular font-dmSans text-primary-text-negative flex items-center gap-1">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width={12}
                            height={12}
                            viewBox="0 0 576 512"
                          >
                            <path
                              fill="currentColor"
                              d="M348.8 32C340.7 46.1 336 62.5 336 80v16H64v224h272v64H64c-35.3 0-64-28.7-64-64V96c0-35.3 28.7-64 64-64zM336 432c0 17.5 4.7 33.9 12.8 48H120c-13.3 0-24-10.7-24-24s10.7-24 24-24zm96-400h96c26.5 0 48 21.5 48 48v352c0 26.5-21.5 48-48 48h-96c-26.5 0-48-21.5-48-48V80c0-26.5 21.5-48 48-48m24 64c-13.3 0-24 10.7-24 24s10.7 24 24 24h48c13.3 0 24-10.7 24-24s-10.7-24-24-24zm0 96c-13.3 0-24 10.7-24 24s10.7 24 24 24h48c13.3 0 24-10.7 24-24s-10.7-24-24-24zm56 144a32 32 0 1 0-64 0a32 32 0 1 0 64 0"
                            ></path>
                          </svg>
                          Online
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className=" p-4 flex flex-col gap-5 justify-between ">
                    <div className="flex flex-col">
                      <h5 className="text-primary-title font-semibold font-poppins text-md line-height-md line-clamp-2">
                        {course.title}
                      </h5>
                      <p className="text-xs font-regular font-dmSans text-primary-text-body">
                        <span>{course.duration}</span> Weeks
                      </p>
                    </div>

                    <div className="flex flex-col ">
                      <h6 className="text-xs font-bold text-primary-subtitle font-dmSans">
                        Who is this for?
                      </h6>
                      <p className="text-vsx font-regular text-primary-text-body line-height-xs font-dmSans">
                        {course.description}
                      </p>
                    </div>

                    <Link
                      href={`/${course.slug}`}
                      className="text-xs font-medium font-dmSans text-blue-500 flex items-center gap-2"
                    >
                      Learn More <GoArrowRight className="text-sm" />
                    </Link>
                  </div>
                </div>
    </>)
}