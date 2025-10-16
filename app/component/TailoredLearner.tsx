import React from "react";
import { Tailored } from "../data/api";

const TailoredLearner = () => {
  return (
    <>
      <section className="bg-white font-dmSans">
        <div className="container py-64">
          <div>
            <div className="text-center mb-8 max-w-824 mx-auto">
              <h2 className="font-poppins font-bold text-2xl line-height-2xl text-primary-title">
                Tailored Learning for Everyone
              </h2>
              <p className="font-dmSans font-medium text-sm line-height-sm text-primary-text-body mb-2">
                Whether you're an individual learner, a team, or an enterprise,
                we have the perfect solution for your growth journey
              </p>
            </div>
            <div className="grid sm:grid-cols-2 mb-4  md:grid-cols-3 gap-6 ">
              {Tailored.slice(0, 3).map((learner) => (
                <div className="p-6 bg-primary-subtle" key={learner.id}>
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                        <div className="h-6 w-6 rounded-full overflow-hidden">
                            <img className="h-full w-full " src="https://broadwayinfosys.com/uploads/testimonials/1759920650.jpg" alt="" />
                        </div>
                        <h6 className=" uppercase text-xs font-bold text-primary-subtitle ">{learner.subtitle} </h6>
                    </div>
                    <div>
                      <h5 className="text-primary-title font-bold font-poppins text-lg mb-4">{learner.title}</h5>
                      <p className="text-sm font-regular text-primary-text-body line-height-sm">{learner.description} </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default TailoredLearner;
