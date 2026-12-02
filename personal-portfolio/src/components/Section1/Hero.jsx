import React from 'react'
import 'remixicon/fonts/remixicon.css'
import Contact from './Contact'
import Card from './Card'


const Hero = () => {
  return (
      <div className='hero-Text h-full w-full flex  flex-col '>
          <div className="hero-top h-1/4  flex gap-20">
              <div className="text-[120px]  font-bold font-heroText">
                  <h4 className='text-[140px]  font-bold font-heroText'>Full-stack</h4>
              </div>
              <div className="right-div flex gap-5 mt-25 ">
                  <h2 className='text-2xl text-center h-12 w-60 bg-white text-gray-600  italic p-2 rounded-4xl '>Projects</h2>
                  <h2 className='text-3xl p-1 text-center  bg-white text-black h-12 w-12 rounded-4xl '><i class="ri-arrow-right-line"></i></h2>
              </div>
          </div>

          <div className="hero-bottom h-[35%] w-full  flex flex-auto justify-between">
              <div className="left-text h-full w-1/3  p-10">
                  <p className='text-xl 1/4  text-gray-400 font-logo'>
                      My goal is to <span className='text-white italic'>write maintainable, clean</span> and <span className='text-white italic'>understandable code</span> to process development was enjoyable
                  </p>
              </div>

              <div className="right-text">
                  <h2 className='text-[120px]  font-bold font-heroText'>Developer</h2>
              </div>
          </div>

          <div className='h-[40%]'><Contact/></div>
          

    </div>
  )
}

export default Hero