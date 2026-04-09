import { motion } from 'framer-motion'
import heroBg from '../../assets/hero-bg.png'

export default function Hero() {
  return (
    <section id="hero" className="relative h-[120vh] flex items-center justify-center overflow-hidden">
      {/* Parallax Background */}
      <div className="absolute inset-0 z-0">
        <motion.div
          initial={{ scale: 1.1 }}
          whileInView={{ scale: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="h-full w-full"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-dark z-10" />
          <img 
            src={heroBg} 
            alt="Hero Background" 
            className="w-full h-full object-cover"
          />
        </motion.div>
      </div>

      {/* Content */}
      <div className="relative z-20 text-center px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5 }}
          className="mb-6"
        >
          <span className="text-primary tracking-[0.5em] uppercase text-xs font-semibold">
            Walimatul 'Ursy
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1.2 }}
          className="font-heading text-6xl md:text-9xl mb-4 text-luxury"
        >
          Ahmad & Siti
        </motion.h2>

        <motion.div
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           transition={{ delay: 1, duration: 1.5 }}
           className="section-divider opacity-50"
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="text-accent/80 font-heading text-2xl md:text-3xl tracking-widest"
        >
          09 . 12 . 2026
        </motion.p>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] tracking-widest uppercase text-primary/40">Gali Lebih Dalam</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-primary/60 to-transparent" />
      </motion.div>
    </section>
  )
}
