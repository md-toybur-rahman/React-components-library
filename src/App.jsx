import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import AnimatedButton from './components/AnimatedButton/AnimatedButton'
import MegneticButton from './components/MegneticButton/MegneticButton'
import LiquidToggle from './components/LiquidToggle/LiquidToggle'
import SpotlightCard from './components/SpotlightCard/SpotlightCard'
import PremiumCard from './components/PremiumCard/PremiumCard'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='p-20 bg-[#050816] min-h-screen text-white flex flex-col items-center justify-center'>
      <div className='h-16 w-16 rounded-3xl overflow-hidden'>
        <img src="./src/assets/youtube_logo.webp" alt="" />
      </div>
      <h1 className="pt-2 text-3xl font-black bg-gradient-to-r from-[#f59e0b] to-[#f97316] bg-clip-text text-transparent bg-[length:300%_100%] tracking-tight animate-gradient text-center">Developers Shadow</h1>
      <div className="flex-1 flex flex-col items-center mt-20">
        {/* <AnimatedButton /> */}
        {/* <MegneticButton /> */}
        {/* <LiquidToggle /> */}
        {/* <SpotlightCard /> */}
        <PremiumCard />
      </div>
    </div>
  )
}

export default App
