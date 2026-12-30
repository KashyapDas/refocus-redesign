import Navbar from './components/Navbar'
import MobileNav from './components/MobileNav'
import Routing from './components/Routing'
import { ScrollProvider } from './components/ScrollProvider'  


const App = () => {
  return (
    <div className='w-screen h-full bg-zinc-900'>

      <ScrollProvider>

        <Navbar />
        <MobileNav />
        <Routing />
      
      </ScrollProvider>
    
    </div>
    
  )
}

export default App
