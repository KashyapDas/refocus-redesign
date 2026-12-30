import React from 'react'
import style from "../style.module.css"

const Stripe = ({data}) => {
  return (
    <div className={`w-full md:w-[33vw] lg:[20vw] h-15 lg:h-28 text-white p-2 lg:px-8 flex items-center justify-between border-solid border-zinc-300 md:border-r-2`}>
      <h1 className={`${style.satoshiBlack} text-xl uppercase md:capitalize md:text-sm lg:text-xl`}>{data.title}</h1>
      <span className={`${style.satoshiBlack} text-md md:text-xs lg:text-lg`}>{data.number}</span>
    </div>
  )
}

export default Stripe
