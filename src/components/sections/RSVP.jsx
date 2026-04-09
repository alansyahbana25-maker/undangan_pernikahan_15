import { motion } from 'framer-motion'
import { useState } from 'react'

export default function RSVP() {
  const [formData, setFormData] = useState({
    name: '',
    attendance: 'hadir',
    guests: '1',
    message: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    const text = `RSVP Undangan Ahmad & Siti%0A---%0ANama: ${formData.name}%0AKonfirmasi: ${formData.attendance}%0AJumlah Tamu: ${formData.guests}%0APesan: ${formData.message}`
    window.open(`https://wa.me/6281234567890?text=${text}`, '_blank')
  }

  return (
    <section id="rsvp" className="py-24 px-6 bg-secondary relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      
      <div className="max-w-xl mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="glass-card shadow-2xl border-primary/20"
        >
          <div className="text-center mb-10">
            <h2 className="font-heading text-4xl text-primary mb-2">RSVP</h2>
            <p className="text-accent/60 text-sm italic">Mohon konfirmasi kehadiran Anda</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm text-primary mb-2 tracking-widest uppercase">Nama Lengkap</label>
              <input 
                type="text" 
                required
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-accent focus:outline-none focus:border-primary/50 transition-colors"
                placeholder="Masukkan nama Anda"
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-primary mb-2 tracking-widest uppercase">Konfirmasi</label>
                <select 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-accent focus:outline-none focus:border-primary/50 appearance-none bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgMCAyNCAyNCIgc3Ryb2tlPSIjRDRBRjM3Ij48cGF0aCBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIHN0cm9rZS13aWR0aD0iMiIgZD0iTTE5IDlsLTcgNy03LTciLz48L3N2Zz4=')] bg-[length:20px] bg-[right_10px_center] bg-no-repeat"
                  onChange={(e) => setFormData({...formData, attendance: e.target.value})}
                >
                  <option value="hadir">Hadir</option>
                  <option value="tidak_hadir">Tidak Hadir</option>
                  <option value="ragu_ragu">Masih Ragu</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-primary mb-2 tracking-widest uppercase">Jumlah Tamu</label>
                <select 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-accent focus:outline-none focus:border-primary/50 appearance-none bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgMCAyNCAyNCIgc3Ryb2tlPSIjRDRBRjM3Ij48cGF0aCBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIHN0cm9rZS13aWR0aD0iMiIgZD0iTTE5IDlsLTcgNy03LTciLz48L3N2Zz4=')] bg-[length:20px] bg-[right_10px_center] bg-no-repeat"
                  onChange={(e) => setFormData({...formData, guests: e.target.value})}
                >
                  <option value="1">1 Orang</option>
                  <option value="2">2 Orang</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm text-primary mb-2 tracking-widest uppercase">Pesan & Doa</label>
              <textarea 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-accent focus:outline-none focus:border-primary/50 h-32 transition-colors resize-none"
                placeholder="Tuliskan ucapan Anda"
                onChange={(e) => setFormData({...formData, message: e.target.value})}
              ></textarea>
            </div>

            <button 
              type="submit"
              className="btn-premium w-full text-center"
            >
              Kirim RSVP via WhatsApp
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  )
}
