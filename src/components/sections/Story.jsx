import { motion } from 'framer-motion'
import { Heart, Sprout, Gem, PartyPopper, Sparkles } from 'lucide-react'

const stories = [
  {
    year: '2022',
    title: 'Pertemuan Pertama',
    desc: 'Semesta mempertemukan kami di sebuah konferensi teknologi. Berawal dari diskusi singkat, tumbuh rasa ketertarikan yang mendalam.',
    icon: <Heart className="text-primary" size={20} />,
    color: 'from-pink-500/20 to-primary/20'
  },
  {
    year: '2023',
    title: 'Menata Niat',
    desc: 'Kami menyadari kesamaan visi dan nilai dalam menjalani hidup. Sejak saat itu, kami berkomitmen untuk saling mendukung dan menjaga.',
    icon: <Sprout className="text-primary" size={20} />,
    color: 'from-emerald-500/20 to-primary/20'
  },
  {
    year: '2025',
    title: 'Langkah Serius',
    desc: 'Dengan restu kedua orang tua, kami melangkah ke jenjang pertunangan dan mulai merencanakan masa depan bersama.',
    icon: <Gem className="text-primary" size={20} />,
    color: 'from-blue-500/20 to-primary/20'
  },
  {
    year: '2026',
    title: 'Hari Bahagia',
    desc: 'Insya Allah, babak baru kehidupan kami dimulai. Mohon doa restu agar menjadi keluarga yang Sakinah, Mawaddah, wa Rahmah.',
    icon: <PartyPopper className="text-primary" size={20} />,
    color: 'from-amber-500/20 to-primary/20'
  }
]

export default function Story() {
  return (
    <section id="story" className="py-32 px-6 bg-dark relative overflow-hidden">
      {/* Decorative Ornaments */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-secondary/20 rounded-full blur-[100px]" />

      <div className="max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sparkles size={16} className="text-primary animate-pulse" />
            <span className="text-primary tracking-[0.4em] uppercase text-[10px] font-bold">Journey of Love</span>
            <Sparkles size={16} className="text-primary animate-pulse" />
          </div>
          <h2 className="font-heading text-5xl md:text-7xl text-luxury mb-6">Kisah Cinta Kami</h2>
          <div className="w-16 h-[2px] bg-primary/40 mx-auto rounded-full" />
        </motion.div>

        {/* Timeline Container */}
        <div className="relative">
          {/* Central Line */}
          <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary/0 via-primary/40 to-primary/0 md:-translate-x-1/2" />

          <div className="space-y-12 md:space-y-24">
            {stories.map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: idx * 0.1 }}
                viewport={{ once: true, margin: "-100px" }}
                className={`relative flex items-center gap-8 md:gap-0 ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
              >
                {/* Dot / Icon Node */}
                <div className="absolute left-[20px] md:left-1/2 w-10 h-10 -translate-x-1/2 z-20 flex items-center justify-center">
                  <div className="absolute inset-0 bg-primary/20 rounded-full blur-md animate-pulse" />
                  <div className="w-8 h-8 rounded-full bg-dark border-2 border-primary flex items-center justify-center shadow-[0_0_15px_rgba(212,175,55,0.4)]">
                    {item.icon}
                  </div>
                </div>

                {/* Content Card Area */}
                <div className="w-full md:w-1/2 flex flex-col items-start px-4">
                  <motion.div 
                    whileHover={{ y: -5 }}
                    className={`w-full max-w-md bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-3xl p-8 hover:border-primary/40 transition-all duration-500 group relative overflow-hidden ${idx % 2 === 0 ? 'md:ml-auto md:mr-12' : 'md:mr-auto md:ml-12'}`}
                  >
                    {/* Inner Reveal Gradient */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none`} />
                    
                    <span className="font-heading text-primary text-3xl mb-1 block relative z-10">{item.year}</span>
                    <h3 className="text-xl font-bold text-accent mb-4 tracking-tight relative z-10">{item.title}</h3>
                    <p className="text-accent/60 text-sm leading-relaxed relative z-10 group-hover:text-accent/90 transition-colors">
                      {item.desc}
                    </p>

                    {/* Decorative Corner */}
                    <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-primary/5 rounded-full blur-xl group-hover:bg-primary/20 transition-all" />
                  </motion.div>
                </div>

                {/* Empty Spacer for Desktop */}
                <div className="hidden md:block md:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
