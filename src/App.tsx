import { useEffect, useState, Suspense } from 'react'
import Lenis from 'lenis'
import './styles/globals.css'

import CurtainLoader from './components/CurtainLoader'
import CustomCursor from './components/CustomCursor'
import Hero from './components/Hero'
import SketchScene from './components/SketchScene'
import Envelope from './components/Envelope'
import OurStory from './components/OurStory'
import Countdown from './components/Countdown'
import RSVP from './components/RSVP'
import Footer from './components/Footer'

function App() {
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })
    const raf = (time: number) => { lenis.raf(time); requestAnimationFrame(raf) }
    requestAnimationFrame(raf)
    return () => lenis.destroy()
  }, [])

  return (
    <div style={{ background: '#1A0F2E', minHeight: '100vh' }}>
      <CurtainLoader onComplete={() => setRevealed(true)} />
      <CustomCursor />
      <main style={{ opacity: revealed ? 1 : 0.4, transition: 'opacity 1s ease' }}>
        <Suspense fallback={null}>
          <Hero />
        </Suspense>
        <SketchScene />
        <Envelope />
        <OurStory />
        <Countdown />
        <RSVP />
        <Footer />
      </main>
    </div>
  )
}

export default App
