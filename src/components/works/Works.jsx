import React from 'react'
import WorksHero from './WorksHero'
import Stripes from './Stripes'
import Showcase from './Showcase'
import Marquee from './Marquee'
import CallToAction from './CallToAction'
import Footer from './Footer'
import MobileContent from './mobileContent'
import { ScrollProvider } from '../ScrollProvider'



const Works = () => {
  
  return (
    <div className='w-screen h-full relative overflow-x-hidden'>
      <MobileContent />
      <WorksHero />
      <Stripes />
      <Showcase />
      <Marquee />
      <CallToAction />
      <Footer />
    </div>
  )
}

export default Works
