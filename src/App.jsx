import { useState, useEffect } from 'react'
import SmoothScroll from './components/SmoothScroll'
import Preloader from './components/Preloader'
import Cover from './components/sections/Cover'
import Hero from './components/sections/Hero'
import Couple from './components/sections/Couple'
import Event from './components/sections/Event'
import Location from './components/sections/Location'
import Story from './components/sections/Story'
import Gallery from './components/sections/Gallery'
import RSVP from './components/sections/RSVP'
import Guestbook from './components/sections/Guestbook'
import Gift from './components/sections/Gift'
import MusicPlayer from './components/MusicPlayer'

function App() {
  const [loading, setLoading] = useState(true)
  const [isOpen, setIsOpen] = useState(false)

  // Handle preventing scroll when invitation is closed
  useEffect(() => {
    if (!isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'auto'
    }
  }, [isOpen])

  return (
    <main className="relative bg-dark min-h-screen">
      {loading && <Preloader setLoading={setLoading} />}
      
      {!isOpen ? (
        <Cover setIsOpen={setIsOpen} />
      ) : (
        <SmoothScroll>
          <Hero />
          <Couple />
          <Event />
          <Location />
          <Story />
          <Gallery />
          <Gift />
          <Guestbook />
          <RSVP />
          
          {/* Footer */}
          <footer className="py-12 bg-black/50 text-center">
            <p className="font-heading text-primary text-xl mb-2">Ahmad & Siti</p>
            <p className="text-accent/40 text-xs tracking-widest uppercase">
              Terima Kasih atas Doa & Restunya
            </p>
          </footer>
        </SmoothScroll>
      )}

      {isOpen && <MusicPlayer />}
      
      {/* Background Grain Overlay */}
      <div className="bg-grain" />
    </main>
  )
}

export default App
