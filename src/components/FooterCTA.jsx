import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail } from 'lucide-react';

const FooterCTA = () => {
  return (
    <footer className="w-full bg-neo-black text-neo-white pt-24 pb-12 px-4 sm:px-8 mt-20 relative overflow-hidden border-t-8 border-neo-black">
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center gap-12 relative z-10">
        
        <div className="flex flex-col gap-6 items-center">
          <motion.div 
            className="inline-block bg-neo-pink text-neo-black px-4 py-2 font-bold uppercase brutal-border-sm transform -rotate-2"
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            Available for new projects
          </motion.div>
          
          <h2 className="font-display font-black text-6xl md:text-8xl lg:text-9xl uppercase tracking-tighter leading-none">
            Let's Build <br/> <span className="text-neo-yellow">Together</span>
          </h2>
        </div>

        <motion.a 
          href="mailto:princelohia9910@gmail.com"
          whileHover={{ scale: 1.05, boxShadow: '12px 12px 0px 0px rgba(255,222,89,1)' }}
          whileTap={{ scale: 0.95, boxShadow: '0px 0px 0px 0px rgba(255,222,89,1)' }}
          className="bg-neo-white text-neo-black brutal-border px-8 py-6 font-black uppercase text-2xl md:text-3xl flex items-center gap-4 transition-all"
        >
          princelohia9910@gmail.com <ArrowRight strokeWidth={4} size={32} />
        </motion.a>

        <div className="w-full h-1 bg-neo-white my-8 opacity-20"></div>

        <div className="w-full flex flex-col md:flex-row justify-between items-center gap-6 font-bold uppercase text-sm">
          <div className="flex items-center gap-4 select-none">
            {/* Custom Neo-Brutalist Option A Monogram Logo (Footer Version) */}
            <div className="relative w-8 h-8 mr-1">
              <div className="absolute bottom-0 right-0 w-6 h-6 bg-neo-blue brutal-border-sm flex items-center justify-center font-display font-black text-neo-black text-xs" style={{ boxShadow: '1px 1px 0px 0px rgba(10,10,10,1)' }}>L</div>
              <div className="absolute top-0 left-0 w-6 h-6 bg-neo-yellow brutal-border-sm flex items-center justify-center font-display font-black text-neo-black text-xs" style={{ boxShadow: '1px 1px 0px 0px rgba(10,10,10,1)' }}>P</div>
            </div>
            <p>© {new Date().getFullYear()} Prince Lohia. All rights reserved.</p>
          </div>
          
          <div className="flex items-center gap-4">
            <a href="https://www.linkedin.com/in/princelohia9910/" target="_blank" rel="noopener noreferrer" className="hover:text-neo-yellow transition-colors flex items-center gap-2">
              LinkedIn
            </a>
          </div>
        </div>
      </div>
      
      {/* Background Marquee Text */}
      <div className="absolute top-1/2 left-0 w-[200%] -translate-y-1/2 -z-0 opacity-5 pointer-events-none overflow-hidden">
        <h1 className="font-display font-black text-[25vw] whitespace-nowrap leading-none uppercase">
          DESIGN CODE LAUNCH DESIGN CODE LAUNCH
        </h1>
      </div>
    </footer>
  );
};

export default FooterCTA;
