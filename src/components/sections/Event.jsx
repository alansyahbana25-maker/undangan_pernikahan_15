import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Clock, MapPin, ExternalLink } from 'lucide-react'

export default function Event() {
  const targetDate = new Date('2026-12-09T08:00:00').getTime()
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime()
      const distance = targetDate - now
      
      if (distance < 0) {
        clearInterval(timer)
      } else {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000)
        })
      }
    }, 1000)
    return () => clearInterval(timer)
  }, [targetDate])

  return (
    <section id="event" className="py-24 px-6 bg-secondary text-accent relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -mr-32 -mt-32 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/5 rounded-full -ml-32 -mb-32 blur-3xl" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-4xl md:text-6xl text-primary mb-4">Informasi Acara</h2>
          <div className="w-24 h-1 bg-primary/30 mx-auto" />
        </motion.div>

        {/* Countdown */}
        <div className="flex justify-center gap-4 md:gap-8 mb-24">
          {[
            { label: 'Hari', value: timeLeft.days },
            { label: 'Jam', value: timeLeft.hours },
            { label: 'Menit', value: timeLeft.minutes },
            { label: 'Detik', value: timeLeft.seconds }
          ].map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="text-center"
            >
              <div className="w-16 h-16 md:w-24 md:h-24 glass-card p-0 flex flex-col justify-center border-primary/20 bg-primary/5">
                <span className="text-2xl md:text-4xl font-heading text-primary">{item.value}</span>
              </div>
              <p className="mt-3 text-[10px] md:text-xs tracking-widest uppercase text-primary/60">{item.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Event Cards */}
        <div className="grid md:grid-cols-2 gap-12">
          {/* Akad Nikah */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="glass-card"
          >
            <h3 className="font-heading text-3xl text-primary mb-8 border-b border-primary/20 pb-4">Akad Nikah</h3>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <Calendar className="text-primary mt-1 shrink-0" />
                <div>
                  <p className="font-semibold text-lg">Minggu, 09 Desember 2026</p>
                  <p className="text-accent/60 text-sm">Save the date</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="text-primary mt-1 shrink-0" />
                <div>
                  <p className="font-semibold text-lg">08:00 - 10:00 WIB</p>
                  <p className="text-accent/60 text-sm">Waktu Penyelenggaraan</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <MapPin className="text-primary mt-1 shrink-0" />
                <div>
                  <p className="font-semibold text-lg">Masjid Raya Al-Bantani</p>
                  <p className="text-accent/60 text-sm line-clamp-2">Jl. Syeikh Nawawi Al-Bantani, KP3B, Serang, Banten</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Resepsi */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="glass-card bg-primary text-secondary border-none"
          >
            <h3 className="font-heading text-3xl text-secondary mb-8 border-b border-secondary/20 pb-4">Resepsi</h3>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <Calendar className="text-secondary mt-1 shrink-0" />
                <div>
                  <p className="font-semibold text-lg">Minggu, 09 Desember 2026</p>
                  <p className="text-secondary/60 text-sm">Hari Kebahagiaan</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="text-secondary mt-1 shrink-0" />
                <div>
                  <p className="font-semibold text-lg">11:00 - 16:00 WIB</p>
                  <p className="text-secondary/60 text-sm">Waktu Penyelenggaraan</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <MapPin className="text-secondary mt-1 shrink-0" />
                <div>
                  <p className="font-semibold text-lg">Grand Ballroom Luxury Hotel</p>
                  <p className="text-secondary/60 text-sm line-clamp-2">Jl. Protokol No. 123, Serang, Banten</p>
                </div>
              </div>
            </div>
            <button className="mt-8 w-full py-3 bg-secondary text-primary rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-black transition-colors">
              <ExternalLink size={18} />
              Buka Google Maps
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
