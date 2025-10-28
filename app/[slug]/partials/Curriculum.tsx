import { Icon } from '@iconify/react'
import React, { useState, useEffect } from 'react'

const Curriculum = [
  {
    id: 1,
    title: "Leadership Funamentals",
    description:
      "Master core leadership principles, styles, and traits that  build credibility and trust. Learn to inspire and influence others with authentic leadership presence.",
    chapter: [
      {
        id: 1,
        title: " What is Leadership? Distinguishing Leadership from Management",
      },
      {
        id: 2,
        title: "Core Leadership Styles and When to Use Them",
      },
      {
        id: 3,
        title: "Building Trust and Credibility as a Leader",
      },
      {
        id: 4,
        title: "Emotional Intelligence in Leadership",
      },
      {
        id: 5,
        title: "Communication Skills for Effective Leaders",
      },
      {
        id: 6,
        title: "Leading by Example: Values and Integrity",
      },
      {
        id: 7,
        title: "Developing Your Personal Leadership Brand Retry",
      },
    ],
  },
  {
    id: 2,
    title: " Coaching and Mentoring Skills",
    description:
      " Develop others through powerful coaching conversations and relationships. Master questioning, active listening, and feedback that unlocks potential.",
       chapter: [
      {
        id: 1,
        title: " What is Leadership? Distinguishing Leadership from Management",
      },
      {
        id: 2,
        title: "Core Leadership Styles and When to Use Them",
      },
      {
        id: 3,
        title: "Building Trust and Credibility as a Leader",
      },
      {
        id: 4,
        title: "Emotional Intelligence in Leadership",
      },
      {
        id: 5,
        title: "Communication Skills for Effective Leaders",
      },
      {
        id: 6,
        title: "Leading by Example: Values and Integrity",
      },
      {
        id: 7,
        title: "Developing Your Personal Leadership Brand Retry",
      },
    ],
  },
  {
    id: 3,
    title: " People Management Skills",
    description:
      "Handle performance reviews, difficult conversations, and team motivation with confidence. Balance results with morale while managing diverse individuals effectively.",
  },
  {
    id: 4,
    title: " Delegation and Empowerment",
    description:
      "Assign the right tasks to the right people while building capability. Create accountability and autonomy that drives both results and growth.",
  },
  {
    id: 5,
    title: "Change Management",
    description:
      "Lead successful transformation using proven change models and strategies. Overcome resistance and build resilience through periods of uncertainty.",
  },
];

const CurriculumSection = () => {
  const [expandedModules, setExpandedModules] = useState<number[]>([0]);
  const [viewAll, setViewAll] = useState<boolean>(false);

  useEffect(() => {
    if (viewAll) {
      setExpandedModules(Curriculum.map((_, index) => index));
    } else {
      setExpandedModules([0]);
    }
  }, [viewAll]);

  const toggleModule = (index: number) => {
    setExpandedModules(prev =>
      prev.includes(index)
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  const toggleViewAll = () => {
    setViewAll(!viewAll);
  };

  return (
     <div className=" bg-gray-subtle ">
          <div className="max-w-[824px] mx-auto py-12">
            <h2 className="text-2xl font-bold text-center font-poppins text-gray-text-title mb-6">
              Our Curriculum
            </h2>
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold text-gray-text-subtitle ">
                  {Curriculum.length} Modules
                </p>
                <button className="py-1.5 px-2 text-xs font-bold text-blue-400 flex items-center gap-2">
                  View All Chapters
                  <Icon
                    icon="flowbite:angle-down-outline"
                    height={14}
                    width={14}
                    className="text-blue-400"
                  />
                </button>
              </div>
              <div className="flex flex-col gap-2">
                {Curriculum.map((item, index) => (
                  <div
                    className="p-6 border border-gray-border bg-white flex flex-col gap-4"
                    key={item.id}
                  >
                    <div className="pb-4 flex flex-col gap-2 border-b border-gray-200  ">
                      <h4 className="font-poppins text-lg font-semibold text-gray-text-title">
                        {item.title}
                      </h4>
                      <p className="text-sm font-regular line-height-sm text-gray-text-subtitle">
                        {item.description}
                      </p>
                    </div>
                    <div className="flex flex-col gap-6">
                      <button
                        onClick={() => toggleModule(index)}
                        className="text-blue-400 font-bold text-xs capitalize px-2 py-1.5 flex items-center gap-2 w-fit cursor-pointer hover:bg-blue-50 transition-colors duration-200"
                      >
                        {expandedModules.includes(index) ? 'Hide' : 'Show'} Chapter Details
                        <Icon
                          icon={expandedModules.includes(index) ? "flowbite:angle-up-outline" : "flowbite:angle-down-outline"}
                          height={14}
                          width={14}
                          className="text-blue-400"
                        />
                      </button>
                      {expandedModules.includes(index) && item.chapter && (
                        <ul className="list-disc ps-6 flex flex-col gap-4">
                          {item.chapter.map((chapter) => (
                            <li className="text-gray-text-title text-sm font-medium line-height-sm" key={chapter?.id}>{chapter?.title}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
  )
}

export default CurriculumSection