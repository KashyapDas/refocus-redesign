import React from 'react'
import Info from '../reusablecompo/Info'

const CallToAction = () => {
    const actionData = [
        {
            head1 : "Up Next: Culture",
            head2 : "Who are we",
            symbol : true,
            heroText : false,
            footer : true,
            button : false,
            wAxis : "30",
        },
        {
            head1 : "Get In Touch",
            head2 : `Let's get to it, together.`,
            symbol : true,
            heroText : true,
            footer : false,
            button : true,
            wAxis : "60", 
        }
    ]
  return (
    <div className='w-full h-fit flex flex-col lg:flex-row gap-y-3 lg:gap-x-2  justify-center mt-10 md:mt-20 lg:mt-40 '>
        {actionData.map((elem,index)=>{
            return <Info key={index} val={elem} />
        })}
    </div>
  )
}

export default CallToAction
