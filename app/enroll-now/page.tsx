import React from 'react'
import FirstStepEnroll from './partials/FirstStepEnroll'
import SecondStepEnroll from './partials/SecondStepEnroll'
import ThirdStepEnroll from './partials/ThirdStepEnroll'

const EnrollNow = () => {
  return (
    <>
      <section className='font-dmSans'>
          <div>
            {/* <FirstStepEnroll/>   */}
            {/* <SecondStepEnroll/> */}
            <ThirdStepEnroll/>
          </div>
      </section>
    </>
  )
}
export default EnrollNow