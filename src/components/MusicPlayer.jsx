import { useState, useRef } from 'react'
import ReactHowler from 'react-howler'
import { motion, AnimatePresence } from 'framer-motion'
import { Music, VolumeX, Volume2 } from 'lucide-react'

export default function MusicPlayer() {
  const [playing, setPlaying] = useState(true)
  const soundRef = useRef(null)

  // Aesthetic Wedding Background Music (Royalty Free)
  const musicUrl = 'https://cdn.pixabay.com/audio/2022/05/27/audio_1808f3030c.mp3' // Romantic Cinematic Piano

  return (
    <div className="fixed bottom-6 right-6 z-[60]">
      <ReactHowler
        src={musicUrl}
        playing={playing}
        loop={true}
        volume={0.5}
        ref={soundRef}
      />
      
      <motion.button
        animate={{ 
          rotate: playing ? 360 : 0,
          scale: playing ? [1, 1.1, 1] : 1
        }}
        transition={{ 
          rotate: { duration: 10, repeat: Infinity, ease: "linear" },
          scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
        }}
        onClick={() => setPlaying(!playing)}
        className="w-12 h-12 bg-primary text-secondary rounded-full flex items-center justify-center shadow-lg shadow-primary/40 focus:outline-none"
      >
        {playing ? <Volume2 size={20} /> : <VolumeX size={20} />}
      </motion.button>

      <AnimatePresence>
        {playing && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="absolute bottom-0 right-16 bg-primary/90 text-secondary text-[10px] font-bold py-1 px-3 rounded-full whitespace-nowrap tracking-widest uppercase flex items-center gap-2"
          >
            <Music size={10} className="animate-pulse" />
            Playing: Romantic Piano
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
