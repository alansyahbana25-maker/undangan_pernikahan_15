import { motion } from 'framer-motion'
import gallerySet from '../../assets/gallery-set.png'

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 px-6 bg-secondary">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-4xl md:text-6xl text-primary mb-4">Galeri Bahagia</h2>
          <div className="w-24 h-1 bg-primary/30 mx-auto mb-6" />
          <p className="text-accent/60 max-w-xl mx-auto">
            Momen-momen indah perjalanan kami menuju hari yang sakral. 
            Kebahagiaan yang kami bagi bersama Anda.
          </p>
        </motion.div>

        {/* Masonry-like Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="lg:col-span-2 lg:row-span-2 overflow-hidden rounded-2xl group"
          >
            <div className="relative h-full">
               <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-all duration-500 z-10" />
               <img 
                 src={gallerySet} 
                 alt="Wedding Gallery 1" 
                 className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
               />
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="overflow-hidden rounded-2xl group h-64 md:h-full"
          >
            <div className="relative h-full">
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-all duration-500 z-10" />
              <img 
                src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800" 
                alt="Wedding Gallery 2" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
              />
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="overflow-hidden rounded-2xl group h-64 md:h-full"
          >
            <div className="relative h-full">
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-all duration-500 z-10" />
              <img 
                src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800" 
                alt="Wedding Gallery 3" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
              />
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 }}
            className="lg:col-span-3 overflow-hidden rounded-2xl group h-80"
          >
            <div className="relative h-full">
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-all duration-500 z-10" />
              <img 
                src="https://images.unsplash.com/photo-1519225495810-751783d9a2a9?auto=format&fit=crop&q=80&w=1200" 
                alt="Wedding Gallery 4" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
