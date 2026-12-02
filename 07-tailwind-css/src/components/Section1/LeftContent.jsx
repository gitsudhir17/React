import React from 'react'
import 'remixicon/fonts/remixicon.css'

const LeftContent = () => {
  return (
    <div className='flex flex-col justify-between h-full w-1/3 px-8 py-4 '>
         <div>
              <h1 className='text-5xl font-[700] mb-7 leading-12'>Prospective <br /><span className='text-blue-400'>customer</span> <br />segmentation</h1>

              <p className='text-cl font-medium text-gray-500'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure laudantium cumque voluptatum ducimus reiciendis! Ratione mollitia porro laboriosam voluptatibus culpa.</p>
         </div>
         <div className='text-8xl font-[500] '>
              <i className="ri-arrow-right-up-line  fir"></i>
         </div>
    </div>
  )
}

export default LeftContent