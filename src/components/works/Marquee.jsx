import SingleMarquee from './SingleMarquee'

const Marquee = () => {

  const allImg = [
    [
    {name : "ae", path : "/Images", format : "png"},
    {name : "ai", path : "/Images", format : "png"},
    {name : "in", path : "/Images", format : "png"},
    {name : "be", path : "/Images", format : "png"},
    {name : "dr", path : "/Images", format : "png"},
    {name : "fb", path : "/Images", format : "png"},
    {name : "pr", path : "/Images", format : "png"},
    {name : "ps", path : "/Images", format : "png"},
    {name : "tw", path : "/Images", format : "png"},
    {name : "xd", path : "/Images", format : "png"},
    {name : "yt", path : "/Images", format : "png"},
  ],
 [
    {name : "ae", path : "/Images", format : "png"},
    {name : "ai", path : "/Images", format : "png"},
    {name : "in", path : "/Images", format : "png"},
    {name : "be", path : "/Images", format : "png"},
    {name : "dr", path : "/Images", format : "png"},
    {name : "fb", path : "/Images", format : "png"},
    {name : "pr", path : "/Images", format : "png"},
    {name : "ps", path : "/Images", format : "png"},
    {name : "tw", path : "/Images", format : "png"},
    {name : "xd", path : "/Images", format : "png"},
    {name : "yt", path : "/Images", format : "png"},
  ]];

  return (
    <div className='w-full h-[20vh] md:h-[40vh] flex flex-col items-center justify-center mt-10 md:mt-20 lg:mt-36 overflow-hidden relative'>
      {allImg.map((items,index)=>(<SingleMarquee key={index} items={items} index={index} />))}
    </div>
  )
}

export default Marquee
