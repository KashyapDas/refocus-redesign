import  { useState } from 'react'
import SingleCase from './SingleCase'
import {motion} from "framer-motion";

const Showcase = () => {

  const showCase = [
    {title : "Web Development", description : "Transforming innovative ideas into seamless digital experiences, I craft responsive web solutions that merge cutting-edge technology with intuitive design. From pixel-perfect interfaces to robust backend architecture, my work delivers impactful results that help businesses thrive in the digital landscape.", firstButton : true , secondButton : false},
    {title : "AI & ML", description : "Pioneering intelligent solutions through advanced machine learning algorithms and artificial intelligence innovation. From predictive analytics to deep learning architectures, we transform complex data into actionable insights. Specializing in custom AI models that drive efficiency, automation, and decision-making across industries.", firstButton : true , secondButton : false},
    {title : "Data Science", description : "Transforming raw information into actionable insights. Leveraging advanced analytics and machine learning to uncover hidden patterns, forecast trends, and drive data-driven decisions. From exploratory analysis to predictive modeling, turning complex data challenges into powerful business solutions", firstButton : true , secondButton : true},
    {title : "Blockchain", description : "Architecting decentralized solutions that revolutionize digital trust. From smart contracts to DeFi protocols, I transform complex blockchain concepts into seamless applications. Building secure, transparent, and scalable systems that bridge the gap between cutting-edge technology and real-world utility, empowering the future of Web3.", firstButton : true , secondButton : false},
    {title : "Internet of Things (IOT)", description : "Pioneering the future of connected living through Internet of Things innovations. From smart sensors to intelligent automation, we transform everyday objects into interconnected solutions that enhance efficiency, streamline operations, and create seamless experiences in our increasingly connected world.", firstButton : true , secondButton : false},
    {title : "Devops", description : "Orchestrating seamless infrastructure through automation and innovation. From continuous integration to robust deployment pipelines, I transform development workflows into efficient, scalable operations. Leveraging modern tools and cloud technologies to bridge the gap between development and operations, ensuring reliable, high-performance software delivery at enterprise scale.", firstButton : true , secondButton : false},
    {title : "Virtual Reality (VR)", description : "Pioneering Virtual Realities: Where Digital Dreams Take Shape. Through immersive experiences and cutting-edge VR technology, I craft virtual worlds that push the boundaries of human interaction. Each project is a gateway to new dimensions, blending innovation with seamless user experiences.", firstButton : true , secondButton : true},
    {title : "Cloud Computing", description : "Utilizing cloud-based platforms to manage and deliver online advertising campaigns, allowing for scalability, real-time data analysis, and efficient campaign optimization, where advertisers can access a vast pool of computing power to target audiences across various digital channels without needing to manage their own physical infrastructure.", firstButton : true , secondButton : true},
  ]

  const [pos, setPos] = useState(-35);
const isMobile = window.innerWidth < 1024;

const mover = (count)=>{
  setPos(count * (isMobile ? 250 : 35)); // 250px per section in mobile, 35vh in desktop
}
  

  return (
    <div className='w-full h-fit text-white mt-16 lg:mt-40 flex flex-col gap-22 lg:gap-0 relative overflow-hidden'>

      {showCase.map((elem,index)=> <SingleCase key={index} data={elem} mover={mover} index={index} /> )}
      
      <div className='w-full h-full absolute top-0 left-0 pointer-events-none hidden lg:block '>
          <motion.div
          initial={{ y: pos }}
          animate={{ y: typeof pos === "number" ? (isMobile ? pos : `${pos}vh`) : 0 }}
          transition={{ease : [0.76, 0, 0.24, 1], duration : 0.9}}
          className='window absolute left-1/2 transform -translate-x-1/2 overflow-hidden w-[90%] sm:w-[80%] md:w-[60%] lg:w-80 h-[250px] sm:h-[300px] md:h-[350px] lg:h-[35vh]'>
            
              <motion.div 
              animate={{y : -pos+'vh'}}
              transition={{ease : [0.16, 1, 0.3, 1], duration : 0.4}}
              className='scence h-full w-full bg-red-100'>
                <img src="https://i.pinimg.com/1200x/f5/57/89/f55789498775ddade8656ef5e3546ac0.jpg" className='w-full h-full object-cover' />
              </motion.div>

              <motion.div 
              animate={{y : -pos+'vh'}}
              transition={{ease : [0.16, 1, 0.3, 1], duration : 0.4}}
              className='scence h-full w-full bg-red-200'>
                <img src="https://i.pinimg.com/736x/25/18/11/251811f54bdb444d134cfc9a8d34a642.jpg" className='w-full h-full object-cover' />
              </motion.div>
              
              <motion.div 
              animate={{y : -pos+'vh'}}
              transition={{ease : [0.16, 1, 0.3, 1], duration : 0.4}}
              className='scence h-full w-full bg-red-300'>
                <img src="https://i.pinimg.com/736x/24/7d/66/247d668068ecfcfce5657a6e64fbe2e6.jpg" className='w-full h-full object-cover' />
              </motion.div>
              
              <motion.div 
              animate={{y : -pos+'vh'}}
              transition={{ease : [0.16, 1, 0.3, 1], duration : 0.4}}
              className='scence h-full w-full bg-red-400'>
                <img src="https://i.pinimg.com/736x/23/ef/a7/23efa724d8662095e87106e7d1cc2c14.jpg" className='w-full h-full object-cover' />
              </motion.div>
              
              <motion.div 
              animate={{y : -pos+'vh'}}
              transition={{ease : [0.16, 1, 0.3, 1], duration : 0.4}}
              className='scence h-full w-full bg-red-500'>
                <img src="https://i.pinimg.com/736x/bf/63/2c/bf632c98228887e12294799bf7a660ba.jpg" className='w-full h-full object-cover' />
              </motion.div>
              
              <motion.div 
              animate={{y : -pos+'vh'}}
              transition={{ease : [0.16, 1, 0.3, 1], duration : 0.4}}
              className='scence h-full w-full bg-red-600'>
                <img src="https://i.pinimg.com/1200x/e0/9d/fa/e09dfaf97cc1cb87a36fb9c252d0242a.jpg" className='w-full h-full object-cover' />
              </motion.div>
              
              <motion.div 
              animate={{y : -pos+'vh'}}
              transition={{ease : [0.16, 1, 0.3, 1], duration : 0.4}}
              className='scence h-full w-full bg-red-700'>
                <img src="https://i.pinimg.com/736x/11/15/87/1115870a18bd479d41de3ef920589592.jpg" className='w-full h-full object-cover' />
              </motion.div>
              
              <motion.div 
              animate={{y : -pos+'vh'}}
              transition={{ease : [0.16, 1, 0.3, 1], duration : 0.4}}
              className='scence h-full w-full bg-red-800'>
                <img src="https://i.pinimg.com/736x/e1/ed/22/e1ed229ae6bc09c02bea0f85bce461b4.jpg" className='w-full h-full object-cover' />
              </motion.div>

          </motion.div>
      </div>


    </div>
  )
}

export default Showcase
