import React from 'react'
import Stripe from './Stripe'

const Stripes = () => {
    const stripe = [
        {title:"Branding",number:78},
        {title:"Designing",number: 87},
        {title:"Deployment",number:92},
        {title:"Development",number: 99},
        {title:"Editing",number:83},
    ]

  return (
    <div className=' mt-15 md:mt-10 lg:mt-15 w-full h-fit flex flex-col md:flex-row items-center justify-between gap-y-2 md:gap-y-0 md:border-b-1 md:border-t-1 md:border-l-1 md:border-solid md:border-zinc-300'>

        {stripe.map((elem,index)=>{
            return  <Stripe key={index} data={elem} />
        })}

      
    </div>
  )
}

export default Stripes
