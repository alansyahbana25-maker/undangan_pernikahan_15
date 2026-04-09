import { motion } from 'framer-motion'

const comments = [
  { name: 'Dr. Andi Herlambang', time: '2 jam yang lalu', message: 'Selamat ya Mas Ahmad dan Mbak Siti. Semoga menjadi keluarga sakinah mawaddah warahmah. Maaf belum bisa hadir langsung, salam dari Jakarta.' },
  { name: 'Keluarga Bpk. H. Mulyadi', time: '5 jam yang lalu', message: 'Alhamdulillah, selamat menempuh hidup baru. Semoga rukun selalu sampai kakek nenek.' },
  { name: 'Sahabat Kuliah', time: 'Kemarin', message: 'Akhirnya nyusul juga! Selamat bro, bahagia terus ya kalian berdua!' }
]

export default function Guestbook() {
  return (
    <section id="guestbook" className="py-24 px-6 bg-dark">
      <div className="max-w-4xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-4xl md:text-6xl text-luxury mb-4">Ucapan & Doa</h2>
          <div className="w-24 h-1 bg-primary/30 mx-auto" />
        </motion.div>

        <div className="space-y-6">
          {comments.map((comment, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="glass-card p-6 border-white/5 bg-white/[0.02]"
            >
              <div className="flex justify-between items-start mb-4">
                <h4 className="font-bold text-primary">{comment.name}</h4>
                <span className="text-[10px] text-accent/30 uppercase tracking-widest">{comment.time}</span>
              </div>
              <p className="text-accent/70 text-sm leading-relaxed italic">"{comment.message}"</p>
            </motion.div>
          ))}
        </div>
        
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-center mt-12 text-accent/40 text-xs tracking-widest uppercase"
        >
          Dan puluhan ucapan lainnya...
        </motion.p>
      </div>
    </section>
  )
}
