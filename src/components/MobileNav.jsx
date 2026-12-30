import { useEffect, useState } from "react";
import style from "./style.module.css";
import {motion} from "framer-motion";
import { NavLink } from "react-router-dom";

const MobileNav = () => {



  const [mobileState, setMobileState] = useState(false);

  const handleNavState = ()=>{
    setMobileState(prev=>!prev);
  }

  const makeNavTransition = ()=>{
    setMobileState(false);
  }

  useEffect(()=>{
    if(mobileState)
    {
      document.body.style.height = "100vh";
    }
    else{
      document.body.style.height = "100%";
    }

    return ()=>document.body.style.height = "100%";


  },[mobileState]);

  return (
    <>
      
      <div className='lg:hidden py-4 px-4 w-full flex items-start justify-between absolute top-0 left-0 bg-zinc-900/30 backdrop-blur-md backdrop-saturate-150 z-50'>
        <h1 className={`text-blue-200 ${style.dancing1} text-2xl font-semibold z-30`}>Refocus</h1>
        <h1 onClick={()=>handleNavState()} className={`text-blue-200 ${style.dancing1} text-2xl font-semibold z-30 `}>Menu</h1>
      </div>

      <motion.div className={
        `w-full h-[100vh] pb-14 absolute left-0 z-20 lg:hidden flex flex-col items-center gap-y-7 justify-center bg-violet-600/30 backdrop-blur-md backdrop-saturate-150
        ${mobileState === true ? "-top-0" : "-top-200"}
        `}
        initial = {{top : "-140vh"}}
        animate = {{top : mobileState ? "0vh" : "-140vh" }}
        transition = {{ duration : 1, ease : [0.85, 0, 0.15, 1] }}
         >

        <NavLink onClick={()=> makeNavTransition()} to="/" className={`text-white ${style.dancing1} text-7xl font-extrabold mt-28`}>Home</NavLink>
        <NavLink onClick={()=> makeNavTransition()} to="/about" className={`text-white ${style.dancing1} text-7xl font-extrabold`}>About</NavLink>
        <NavLink onClick={()=> makeNavTransition()} to="/works" className={`text-white ${style.dancing1} text-7xl font-extrabold`}>Works</NavLink>
        <NavLink onClick={()=> makeNavTransition()} to="/portfolio" className={`text-white ${style.dancing1} text-7xl font-extrabold`}>Portfolio</NavLink>
      
      </motion.div>

    </>
  )
}

export default MobileNav
