import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, CreditCard, Wallet } from 'lucide-react';

const GiftCard = ({ type, name, number, icon: Icon }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(number);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="glass-card flex flex-col items-center text-center group hover:border-primary/50 transition-all duration-500 relative overflow-hidden">
      {/* Decorative gradient background on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-500 relative z-10">
        <Icon className="text-primary w-8 h-8" />
      </div>
      
      <h3 className="font-heading text-2xl text-primary mb-2 relative z-10">{type}</h3>
      <p className="text-sm text-accent/60 mb-6 uppercase tracking-widest relative z-10">{name}</p>
      
      <div className="bg-black/30 px-6 py-3 rounded-xl border border-white/10 flex items-center gap-4 mb-8 font-mono tracking-widest relative z-10 group-hover:border-primary/30 transition-colors">
        <span className="text-accent text-lg">{number}</span>
        <button 
          onClick={handleCopy}
          className="p-2 hover:bg-primary/20 rounded-full text-primary transition-all duration-300 active:scale-90"
          title="Salin Nomor"
        >
          {copied ? <Check size={20} className="text-green-400" /> : <Copy size={20} />}
        </button>
      </div>
      
      {copied && (
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xs text-primary font-medium absolute bottom-4 uppercase tracking-tighter"
        >
          Nomor Berhasil Disalin
        </motion.span>
      )}
    </div>
  );
};

const Gift = () => {
  return (
    <section id="gift" className="py-24 px-6 relative overflow-hidden bg-dark">
      {/* Background Ornaments */}
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary/5 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-16"
        >
          <span className="text-primary tracking-[0.4em] uppercase text-xs mb-4 block font-medium">Digital Gift</span>
          <h2 className="text-luxury text-5xl md:text-6xl mb-8">Tanda Kasih</h2>
          <div className="w-24 h-px bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mb-8" />
          <p className="text-accent/70 max-w-2xl mx-auto leading-relaxed">
            Doa restu Anda merupakan karunia yang sangat berarti bagi kami. 
            Namun jika Anda ingin memberikan tanda kasih, Anda dapat memberikannya melalui saluran digital berikut ini. 
            Terima kasih atas segala perhatian dan kebaikan Anda.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <GiftCard 
              type="Bank BRI"
              name="Ahmad Mustofa"
              number="1234 5678 9012 345"
              icon={CreditCard}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <GiftCard 
              type="DANA"
              name="Siti Kamila"
              number="0812 3456 7890"
              icon={Wallet}
            />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-20"
        >
          <div className="section-divider" />
        </motion.div>
      </div>
    </section>
  );
};

export default Gift;
