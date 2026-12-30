import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './home/Home'
import Works from './works/Works'
import About from './about/About'
import Portfolio from './portfolio/Portfolio'

const Routing = () => {
  return (
    <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/portfolio' element={<Portfolio />} />
        <Route path='/works' element={<Works />} />
    </Routes>
  )
}

export default Routing
