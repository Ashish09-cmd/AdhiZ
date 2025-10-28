import { Icon } from "@iconify/react";
import React, { useState } from "react";

interface FAQItem {
  question: string;
  answer: string;
}

const FAQ = () => {
  const faqs: FAQItem[] = [
    {
      question: "Who should enroll to this course?",
      answer:
        "Handle performance reviews, difficult conversations, and team motivation with confidence. Balance results with morale while managing diverse individuals effectively.",
    },
    {
      question: "Can I get a Certificate after completion?",
      answer:
        "You can enroll in a course by visiting the courses page, selecting the course you're interested in, and clicking the enroll button. You may need to create an account first.",
    },
    {
      question: "What will I learn from this course?",
      answer:
        "Prerequisites vary by course. Some courses require basic knowledge in the subject area, while others are beginner-friendly. Check the course details for specific requirements.",
    },
    {
      question: "How will this course help me in my career?",
      answer:
        "Yes, our platform is fully responsive and can be accessed on mobile devices, tablets, and desktops for a seamless learning experience.",
    },
    {
      question: "How can I enroll in this course?",
      answer:
        "We provide support through our help center, community forums, and direct instructor communication. You can also reach out to our support team for assistance.",
    },
  ];

  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <>
      <section className="bg-primary-subtle font-dmSans">
        <div className="py-12 max-w-206 mx-auto text-center ">
          <h2 className="mb-6 font-bold font-poppins text-2xl text-black ">
            Frequently Asked Question
          </h2>
          <div className="accordion max-w-4xl mx-auto">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="accordion-item border-b border-gray-300 mb-2 p-4 flex flex-col gap-4 bg-white "
              >
                <button
                  className="accordion-button w-full text-left focus:outline-none  transition-colors duration-200 flex justify-between items-center"
                  onClick={() => toggleAccordion(index)}
                >
                  <span className="font-medium text-md  text-gray-text-title font-poppins ">
                    {faq.question}
                  </span>
                  <span className="text-xl text-black ">
                    {activeIndex === index ? (
                      <Icon
                        icon="flowbite:angle-up-outline"
                        className="text-lg text-black"
                      />
                    ) : (
                      <Icon
                        icon="flowbite:angle-down-outline"
                        className="text-lg text-black"
                      />
                    )}
                  </span>
                </button>
                {activeIndex === index && (
                  <div className="accordion-content text-start text-sm font-regular line-height-sm text-gray-text-body">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default FAQ;
