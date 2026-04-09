import { motion } from 'framer-motion'
import coupleProfile from '../../assets/couple-profile.png'

export default function Couple() {
  return (
    <section id="couple" className="py-24 px-6 bg-dark overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* Quran Verse */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center mb-24"
        >
          <p className="text-primary font-heading text-xl md:text-2xl mb-6 italic">
            "Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang."
          </p>
          <span className="text-primary/60 text-sm tracking-widest font-body uppercase">
            (QS. Ar-Rum: 21)
          </span>
        </motion.div>

        {/* Pair Container */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-16 md:gap-32">
          
          {/* Groom */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="text-center group"
          >
            <div className="relative mb-8 mx-auto w-64 h-64 md:w-80 md:h-80">
              <div className="absolute inset-0 border-2 border-primary/30 rounded-full scale-110 group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-primary/10 rounded-full animate-pulse" />
              <img 
                src={coupleProfile} 
                alt="Groom" 
                className="w-full h-full object-cover rounded-full border-4 border-dark grayscale-[50%] group-hover:grayscale-0 transition-all duration-700"
                style={{ objectPosition: '70% 20%' }}
              />
            </div>
            <h3 className="font-heading text-3xl md:text-4xl text-luxury mb-4">Ahmad Sulaiman, S.T.</h3>
            <p className="text-accent/60 text-sm mb-2">Putra dari Bapak H. Ahmad & Ibu Hj. Aminah</p>
          </motion.div>

          {/* Ampersand */}
          <div className="font-fancy text-primary text-6xl md:text-8xl opacity-30">&</div>

          {/* Bride */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="text-center group"
          >
            <div className="relative mb-8 mx-auto w-64 h-64 md:w-80 md:h-80">
              <div className="absolute inset-0 border-2 border-primary/30 rounded-full scale-110 group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-primary/10 rounded-full animate-pulse" />
              <img 
                src={coupleProfile} 
                alt="Bride" 
                className="w-full h-full object-cover rounded-full border-4 border-dark grayscale-[50%] group-hover:grayscale-0 transition-all duration-700"
                style={{ objectPosition: '30% 20%' }}
              />
            </div>
            <h3 className="font-heading text-3xl md:text-4xl text-luxury mb-4">Siti Aminah, M.Ak.</h3>
            <p className="text-accent/60 text-sm mb-2">Putri dari Bapak H. Fauzi & Ibu Hj. Fatimah</p>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
