import React from 'react'
import style from "../style.module.css"
import { IoLogoHackernews } from "react-icons/io";
import { NavLink } from 'react-router-dom';

const Footer = () => {
  return (
    <div className='w-screen mt-10 lg:mt-40 flex flex-col lg:flex-row '>
      
      <div className="left w-screen lg:w-[55%] flex lg:items-center justify-start p-2 lg:p-0 lg:justify-center">
        <h1 className={`${style.satoshiBold} text-white text-[13vh] lg:text-[12vw]  ]`} >refokus.</h1>
      </div>

      <div className="right w-full lg:w-[45%] p-3 text-white flex gap-5 justify-around">

        <div className="col1">
          <h1 className={`${style.satoshiBold} text-lg lg:text-2xl`}>Socials</h1>
          <div className='flex flex-col gap-y-2 mt-5'>
            {["Instagram","Github (X?)","LinkedIn"].map((elem,index)=>{
              return <h2 key={index} className={`${style.satoshiMedium} text-xs lg:text-lg`}>{elem}</h2>
            })}
          </div>
        </div>
        <div className="col2">
          <h1 className={`${style.satoshiBold} text-lg lg:text-2xl`}>Sitemap</h1>
          <div className='flex flex-col gap-y-2 mt-5'>
            {["home","about","works","portfolio"].map((elem,index)=>{
              return <NavLink to={elem!="home" ? `/${elem}` : "/" } key={index} className={`${style.satoshiMedium} text-xs lg:text-lg capitalize`}>{elem}</NavLink>
            })}
          </div>
        </div>

        <div className="col3 w-1/2">

          <p className={`${style.satoshiBlack} text-xs lg:text-lg mt-10 lg:mt-20 `}>Refokus is a pioneering digital agency driven by design and empowered by technology.</p>
          
          <div className='bg-blue-800 text-white flex gap-x-1 lg:gap-x-3 items-center w-fit p-2 cursor-pointer rounded-xs mt-3'>
            <IoLogoHackernews className=' text-xl lg:text-3xl'/>
            <h1 className={`${style.satoshiBold} text-sm lg:text-lg`}>Enterprice Partner</h1>
          </div>
        
        </div>


      
      </div>


    </div>
  )
}

export default Footer
