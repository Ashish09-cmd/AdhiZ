import React from 'react'
import Hero from './component/Hero'
import Courses from './component/Courses'
import EmpoweringGrowth from './component/EmpoweringGrowth'
import CourseSkills from './component/CourseSkills'
import TailoredLearner from './component/TailoredLearner'
import SpecilizedGoals from './component/SpecilizedGoals'

const page = () => {
  return (
    <>
      <Hero/>
      <Courses/>
      <EmpoweringGrowth/>
      <CourseSkills/>
      <TailoredLearner/>
      <SpecilizedGoals/>
    </>
  )
}

export default page