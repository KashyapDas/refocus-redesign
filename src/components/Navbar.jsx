import React from 'react'
import style from './style.module.css'
import Button from './reusablecompo/Button'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='p-2 max-w-screen-xl h-fit mx-auto text-white hidden lg:flex items-center justify-between'>
        
        <div className='flex items-center'>
            <div className='mr-20'>
                <h1 className={`${style.satoshiBlack} text-4xl`}>refokus.</h1>
            </div>
            {
                ["home","about","works","portfolio"].map((item,index)=>{
                    return <NavLink to={`${item === "home" ? "/" : item}`} key={index} className={`${style.satoshiMedium} text-xl mx-5 cursor-pointer hover:text-zinc-200 capitalize`}>{item}</NavLink>
                })
            }
        </div>
        <Button />
    </div>
  )
}

export default Navbar
