import { features } from "process";
import React from "react";

const data = {
  title: "Specialized Skill Trainings for Specialized Goals",
  description:
    "Adhiz delivers soft skills training for entrepreneurs, students, managers, and women professionals—blending essential skills with tailored content and real-world practice for immediate impact.",
  features: [
    {
      id:1,
      title: "Expert Trainers",
      description:
        "10+ years of corporate leadership and development experience.",
    },
    {
      id:2,
      title: "Flexible Delivery",
      description: "Live online and onsite classes to fit your needs.",
    },
    {
      id:3,
      title: "Personalized Learning",
      description: "Custom skill mapping and tailored action plans.",
    },
    {
      id:4,
      title: "Interactive Methods",
      description: "Hands-on workshops, role-playing, and case studies.",
    },
    {
      id:5,
      title: "Ongoing Support",
      description: "Exclusive resources and alumni network access.",
    },
  ],
  cta: {
    text: "Contact Us",
    link: "/contact",
  },
};

const SpecilizedGoals = () => {
  return (
    <>
      <section className="bg-gray-subtle font-dmSans specilized-goals-section relative overflow-hidden">
        <div className="container ">
          <div className="grid md:grid-cols-12 items-center">
            <div className="col-span-7 ">
              <div className="max-w-506 mb-4">
                <h3 className="text-2xl mb-6 font-bold font-poppins text-primary-title line-height-2xl max-w-400">
                  {data.title}
                </h3>
                <p className="text-sm font-regular line-height-sm text-[#242434]">
                  {data.description}
                </p>
              </div>
              <ul className="flex flex-col gap-2 mb-6">
                {data.features.map((item) => (
                  <li className="text-sm  font-regular text-black flex items-center gap-2" key={item.id}>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width={20}
                      height={20}
                      viewBox="0 0 24 24"
                      className="text-[#73B871]"
                    >
                      <path
                        fill="currentColor"
                        d="m10.6 13.8l-2.15-2.15q-.275-.275-.7-.275t-.7.275t-.275.7t.275.7L9.9 15.9q.3.3.7.3t.7-.3l5.65-5.65q.275-.275.275-.7t-.275-.7t-.7-.275t-.7.275zM12 22q-2.075 0-3.9-.788t-3.175-2.137T2.788 15.9T2 12t.788-3.9t2.137-3.175T8.1 2.788T12 2t3.9.788t3.175 2.137T21.213 8.1T22 12t-.788 3.9t-2.137 3.175t-3.175 2.138T12 22"
                      ></path>
                    </svg>
                    <strong className="text-sm font-bold">{item.title}</strong>{" "}
                    <span>-</span> {item.description}
                  </li>
                ))}
              </ul>
              <div className="mt-10">
                <a href="#contact" className="uppercase text-sm font-medium text-blue-50 py-3 px-4 bg-primary-color ">
                  CONTACT US
                </a>
              </div>
            </div>
            <div className="image-skills col-span-5">
              <div className="image-mask ">
                 <div className="image-box h-full w-full">
                    <img src="./assets/specilized-skills.png" alt="" />
                 </div>
              </div>
             </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default SpecilizedGoals;
