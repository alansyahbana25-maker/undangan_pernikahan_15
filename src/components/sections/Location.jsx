import { motion } from 'framer-motion'
import { MapPin, Navigation } from 'lucide-react'

export default function Location() {
  const mapUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3958.8579040851493!2d112.7230913!3d-7.039868799999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd80f7d54483777%3A0x63390c5c64c73046!2sMasjid%20Agung%20Bangkalan!5e0!3m2!1sen!2sid!4v1712640000000!5m2!1sen!2sid"

  return (
    <section id="location" className="py-24 px-6 bg-dark overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <span className="text-primary tracking-[0.3em] uppercase text-xs font-semibold block mb-4">Location</span>
          <h2 className="font-heading text-4xl md:text-6xl text-luxury mb-4">Lokasi Acara</h2>
          <div className="w-24 h-1 bg-primary/30 mx-auto" />
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12 items-center">
          {/* Map Container */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="lg:col-span-3 h-[400px] md:h-[500px] rounded-3xl overflow-hidden border-2 border-primary/20 shadow-2xl relative group"
          >
            <iframe 
              src={mapUrl}
              className="w-full h-full grayscale-[20%] group-hover:grayscale-0 transition-all duration-700"
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
            
            {/* Overlay Gradient */}
            <div className="absolute inset-0 pointer-events-none border-[12px] border-dark/20 rounded-3xl" />
          </motion.div>

          {/* Info Card */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="lg:col-span-2 space-y-8"
          >
            <div className="glass-card border-primary/20 bg-primary/5 active:scale-95 transition-transform cursor-pointer">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-secondary">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-heading text-2xl text-primary">Masjid Agung Bangkalan</h4>
                  <p className="text-accent/40 text-xs tracking-widest uppercase">Venue Utama</p>
                </div>
              </div>
              
              <p className="text-accent/70 text-sm leading-relaxed mb-8">
                Jl. Syeikh Moh. Cholil No.1, Demangan, Kec. Bangkalan, Kabupaten Bangkalan, Jawa Timur 69115.
              </p>

              <a 
                href="https://maps.app.goo.gl/S4m79K6c64c73046" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn-premium w-full flex items-center justify-center gap-3 group"
              >
                <Navigation size={18} className="group-hover:rotate-12 transition-transform" />
                Petunjuk Arah
              </a>
            </div>

            <div className="hidden lg:block p-8 border border-white/5 rounded-3xl text-center">
               <p className="text-accent/30 text-xs italic">
                 Diharapkan untuk hadir 15 menit sebelum acara dimulai guna kelancaran prosesi akad nikah.
               </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
