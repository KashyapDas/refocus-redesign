import React from 'react'
import style from "../style.module.css";

const SingleCase = ({data,mover,index,opacityManager}) => {
  return (
    <div onMouseEnter={()=>mover(index)} onTouchStart={()=>mover(index)} onMouseLeave={()=>mover(-7)} className='w-full h-fit lg:h-[35vh] bg-zinc-900  hover:bg-violet-600 flex flex-col lg:flex-row p-2 overflow-hidden cursor-pointer'>
        <div className="title px-2 lg:w-1/2 lg:flex lg:items-center lg:p-10">
            <h1 className={`text-white ${style.satoshiRegular} font-bold text-4xl lg:text-5xl`}>{data.title}</h1>
        </div>
        <div className="desc p-2 lg:w-1/2 lg:flex lg:flex-col lg:justify-center lg:items-end lg:p-10 ">
            <h2 className={`text-white ${style.satoshiMedium} font-medium md:text-sm lg:text-[2vh] lg:w-[70%]`}>{data.description}</h2>
            <div className="button flex gap-5 mt-3 lg:w-[70%]">
                {data.firstButton && <button className={`bg-white text-black lg:cursor-pointer py-1 px-4 text-sm lg:text-md rounded-full ${style.satoshiBold}`}>Live Website</button>}
                
                {data.secondButton && <button className={`bg-white text-black lg:cursor-pointer py-1 lg:py-2 px-4 text-sm lg:text-md rounded-full ${style.satoshiBold}`}>Research Paper</button>}
            </div>
        </div>
      
    </div>
  )
}

export default SingleCase
