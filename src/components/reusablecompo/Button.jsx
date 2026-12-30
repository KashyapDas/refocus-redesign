import React from 'react'
import style from "../style.module.css"
import { FaArrowTurnUp } from "react-icons/fa6";

const Button = () => {
  return (
    <div className='bg-white text-black py-2 px-10 rounded-full cursor-pointer'>
      <h1 className={`${style.dramaMedium} text-xl flex items-center justify-center gap-x-2`}>Get Started<FaArrowTurnUp className='rotate-90 origin-center mt-1'/> </h1>
    </div>
  )
}

export default Button
