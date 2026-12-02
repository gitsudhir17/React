import React from 'react'
import LanguageSelector from './LanguageSelector'

const Navbar = () => {
  return (
    <div className=' flex items-center justify-between relative '>
       <div className='flex items-center justify-between nav-text-bar w-[60%] px-6  py-2'>
        <div className="nav-logo ">
          <h4 className='text-2xl font-heroText font-bold tracking-wide'>Sudhir Tiwari</h4>
        </div>

        <div className=" flex gap-10 personal-info ">
          <h4> About</h4>
          <h4>Projects</h4>
          <h4>Articles</h4>
          <h4>Contact</h4>
  
        </div>
       </div>


      <LanguageSelector/>

        
    </div>
  )
}

export default Navbar