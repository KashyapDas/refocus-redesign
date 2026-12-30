import React from 'react'
import style from "../style.module.css"
import { HiOutlineArrowLongRight } from "react-icons/hi2";

// style={{width : val.wAxis, height : val.hAxis}}

const Info = ({val}) => {
  return (
    <div  className={`bg-zinc-950 text-white flex flex-col justify-start relative rounded-md hover:bg-violet-600 cursor-pointer w-full ${val.wAxis === "60" ? "lg:w-[60vw]" : "lg:w-[30vw]"} h-[35vh] lg:h-[58vh] `}>
        
        <div className="heading flex justify-between p-3 h-[30%]">
            <div className="left">
                <h2 className={`${style.satoshiMedium} text-4xl font-semibold lg:text-4xl`}>{val.head1}</h2>
                <h1 className={`${style.satoshiBold} text-md mt-1`}>{val.head2}</h1>
            </div>
            <div className="right">
                {val.symbol && <HiOutlineArrowLongRight className=' text-xl lg:text-3xl cursor-pointer'/>}
            </div>
        </div>

        <div className="heroHeading mt-5 h-[50%] lg:h-[50%] flex items-end overflow-hidden">
            {val.heroText && <h1 className={`${style.satoshiBlack} text-4xl lg:text-7xl p-3 w-full uppercase`}>Start a Project</h1>}
        </div>

        <div className="footer lg:h-[20%] flex items-end">
            {val.footer && <h1 className={`${style.satoshiMedium} inline p-2 text-md lg:text-xl`}>Explore what drives our team</h1>}
            {val.button && <h1 className={`${style.satoshiMedium} border-2 border-solid border-white  w-fit rounded-full text-sm lg:text-lg px-5 py-0.5 ml-2 mb-2 lg:px-10 lg:py-2`}>Contact Us</h1>}
        </div>

    </div>
  )
}

export default Info
