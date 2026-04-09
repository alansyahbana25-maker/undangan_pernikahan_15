import { motion } from 'framer-motion'
import { MailOpen } from 'lucide-react'
import heroBg from '../../assets/hero-bg.png'

export default function Cover({ setIsOpen }) {
  // Get guest name from URL
  const queryParams = new URLSearchParams(window.location.search)
  const guestName = queryParams.get('to') || 'Tamu Undangan'

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden">
      {/* Background with zoom effect */}
      <motion.div 
        initial={{ scale: 1.2 }}
        animate={{ scale: 1 }}
        transition={{ duration: 10, repeat: Infinity, repeatType: "reverse" }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-black/60 z-10" />
        <img 
          src={heroBg} 
          alt="Wedding Background" 
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Content */}
      <div className="relative z-20 text-center px-6 max-w-2xl">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="text-primary font-body tracking-[0.4em] uppercase text-xs mb-4"
        >
          Special Invitation
        </motion.p>
        
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, duration: 1.5, ease: "easeOut" }}
          className="font-heading text-5xl md:text-7xl mb-8 leading-tight text-luxury"
        >
          The Wedding of <br />
          <span className="text-luxury">Ahmad & Siti</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="mb-12"
        >
          <p className="text-accent/60 text-sm mb-2 italic">Kepada Bapak/Ibu/Saudara/i:</p>
          <h2 className="text-2xl md:text-3xl font-heading text-accent">{guestName}</h2>
        </motion.div>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ delay: 2, duration: 0.8 }}
          onClick={() => setIsOpen(true)}
          className="btn-premium flex items-center gap-3 mx-auto group"
        >
          <MailOpen className="w-5 h-5 group-hover:animate-bounce" />
          Buka Undangan
        </motion.button>
      </div>

      {/* Decorative corners */}
      <div className="absolute top-8 left-8 w-24 h-24 border-t-2 border-l-2 border-primary/30 pointer-events-none" />
      <div className="absolute bottom-8 right-8 w-24 h-24 border-b-2 border-r-2 border-primary/30 pointer-events-none" />
    </div>
  )
}
