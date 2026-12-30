import  { useState } from 'react'
import style from "../style.module.css";
import {  useScroll } from 'framer-motion';

const WorksHero = () => { 

    const [images, setImages] = useState([
        {url : "https://i.pinimg.com/736x/27/51/ba/2751bac0121cf4a0941383fd100efe30.jpg", top:"60%",left:"40%",isActive : false},
        {url : "https://i.pinimg.com/736x/53/9d/b0/539db062ba9a32af22ea8cf62925042a.jpg", top:"50%",left:"50%",isActive : false},
        {url : "https://i.pinimg.com/736x/3c/61/84/3c6184ddca424bb7b0772227d2ceded8.jpg", top:"75%",left:"35%",isActive : false},
        {url : "https://i.pinimg.com/736x/ba/c5/9f/bac59fed972bf5ab732a5d3423a74b1a.jpg", top:"80%",left:"55%",isActive : false},
        {url : "https://i.pinimg.com/736x/47/56/45/47564535fc95ee822d03521826822562.jpg", top:"45%",left:"30%",isActive : false},
        {url : "https://i.pinimg.com/736x/0f/97/1e/0f971e09ea6a6966bfb12190c409e116.jpg", top:"45%",left:"60%",isActive : false},
    ]);

    const {scrollYProgress} = useScroll();

    scrollYProgress.on("change",(data)=>{

        const showHideImage = (arr) =>{
            setImages(prev=>(
                prev.map((elem,index)=> arr.indexOf(index) === -1 ? {...elem,isActive : false} : {...elem, isActive : true})
            ))
        }
        switch(Math.floor(data*100))
        {
            case 0 :
                showHideImage([]);
                break;
            case 1 :
                showHideImage([0]);
                break;
            case 2 :
                showHideImage([0,1]);
                break;
            case 3 :
                showHideImage([0,1,2]);
                break;
            case 4 :
                showHideImage([0,1,2,3]);
                break;
            case 5 :
                showHideImage([0,1,2,3,4]);
                break;
            case 6 :
                showHideImage([0,1,2,3,4,5]);
                break;
        }
    })

  return (
    <div className='max-w-screen-xl h-[40vw] mx-auto p-2 flex items-center justify-center relative -mt-[6vh] md:mt-10'>

        <h1 className={`${style.satoshiBlack} text-[33vw] md:text-[30vw] lg:text-[25vw] text-white select-none`}>works</h1>
        
        <div className="image-div absolute h-full w-full top-0 left-0">
            {images.map((img,index)=>{
                return (img.isActive && (<img key={index} src={img.url} className='h-[15vh] w-[15vh] lg:h-[13vw] lg:w-[13vw] object-cover absolute rounded-md -translate-x-[50%] -translate-y-[50%]' style={{top : img.top, left: img.left}}  />))
            })}
        </div>


    </div>
  )
}

export default WorksHero
