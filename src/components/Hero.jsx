import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Code2, Cpu, Smartphone } from 'lucide-react';
import profileImg from '../assets/profile.png';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { y: 60, opacity: 0, rotate: -3 },
    visible: { 
      y: 0, 
      opacity: 1, 
      rotate: 0,
      transition: { type: "spring", stiffness: 180, damping: 15 }
    }
  };

  return (
    <section className="relative pt-32 lg:pt-40 pb-20 w-full flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
      
      {/* Left Column: Text & Content */}
      <div className="flex flex-col items-center lg:items-start text-center lg:text-left gap-8 w-full lg:w-7/12 relative z-10">
        <motion.div 
          className="inline-flex items-center gap-2 bg-neo-yellow brutal-border px-4 py-2 font-bold uppercase tracking-tight"
          style={{ boxShadow: 'var(--shadow-brutal-button)' }}
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          <div className="w-3 h-3 bg-neo-pink rounded-full brutal-border-sm animate-pulse" />
          <span>CS Engineering Student & Founder</span>
        </motion.div>

        <motion.h1 
          className="font-display font-black text-6xl md:text-[8vw] lg:text-[7vw] leading-[0.85] uppercase tracking-tighter flex flex-col items-center lg:items-start w-full"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="overflow-hidden w-full"><motion.div variants={itemVariants}>PRINCE</motion.div></div>
          <div className="overflow-hidden flex items-center justify-center lg:justify-start gap-4 w-full">
            <motion.div variants={itemVariants}>LOHIA</motion.div>
            <motion.div 
              variants={itemVariants}
              className="hidden sm:flex w-14 h-14 md:w-16 md:h-16 bg-neo-blue brutal-border items-center justify-center -rotate-12 transition-transform hover:rotate-0"
              style={{ boxShadow: 'var(--shadow-brutal)' }}
            >
              <Code2 size={36} strokeWidth={3} className="text-neo-black" />
            </motion.div>
          </div>
        </motion.h1>

        <motion.p 
          className="max-w-2xl text-lg md:text-xl lg:text-2xl font-bold brutal-border p-6 bg-neo-white text-left mt-2"
          style={{ boxShadow: 'var(--shadow-brutal-lg)' }}
          initial={{ opacity: 0, scale: 0.9, rotate: 1 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ type: "spring", delay: 0.6, stiffness: 150 }}
        >
          Building next-generation digital experiences. <br className="hidden md:block"/>
          From <span className="text-neo-pink bg-neo-black px-2 inline-block -rotate-2 transform">AI Contract Risk</span> engines to native <span className="text-neo-yellow bg-neo-black px-2 inline-block rotate-1 transform">Android apps</span>.
        </motion.p>

        <motion.div 
          className="flex flex-col sm:flex-row gap-6 mt-4 w-full sm:w-auto px-4 sm:px-0"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <motion.a 
            href="#projects"
            whileHover={{ scale: 1.05, x: -4, y: -4, boxShadow: 'var(--shadow-brutal-lg)' }}
            whileTap={{ scale: 0.95, x: 4, y: 4, boxShadow: '0px 0px 0px 0px rgba(10,10,10,1)' }}
            className="w-full sm:w-auto bg-neo-black text-neo-white brutal-border px-8 py-4 font-black uppercase text-xl flex items-center justify-center gap-3 transition-transform text-center"
            style={{ boxShadow: 'var(--shadow-brutal-button)' }}
          >
            View Projects <ArrowRight strokeWidth={4} />
          </motion.a>
          
          <motion.a 
            href="mailto:princelohia9910@gmail.com"
            whileHover={{ scale: 1.05, x: -4, y: -4, boxShadow: 'var(--shadow-brutal-lg)' }}
            whileTap={{ scale: 0.95, x: 4, y: 4, boxShadow: '0px 0px 0px 0px rgba(10,10,10,1)' }}
            className="w-full sm:w-auto bg-neo-pink text-neo-black brutal-border px-8 py-4 font-black uppercase text-xl transition-transform text-center"
            style={{ boxShadow: 'var(--shadow-brutal-button)' }}
          >
            Contact Me
          </motion.a>
        </motion.div>
      </div>

      {/* Right Column: Profile Image Card */}
      <div className="w-full lg:w-5/12 flex justify-center items-center relative z-10">
        <motion.div 
          className="relative bg-neo-white brutal-border p-4 max-w-[280px] sm:max-w-[340px]"
          style={{ boxShadow: 'var(--shadow-brutal-lg)' }}
          initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: 2 }}
          transition={{ type: "spring", stiffness: 120, delay: 0.4 }}
          whileHover={{ 
            scale: 1.03, 
            rotate: 0, 
            boxShadow: '16px 16px 0px 0px rgba(10,10,10,1)' 
          }}
        >
          {/* Neon accent boxes behind the image frame */}
          <div className="absolute -top-3 -left-3 w-8 h-8 bg-neo-yellow brutal-border-sm -z-10" />
          <div className="absolute -bottom-3 -right-3 w-8 h-8 bg-neo-blue brutal-border-sm -z-10" />
          
          <img 
            src={profileImg} 
            alt="Prince Lohia Illustration Portrait" 
            className="w-full h-auto object-cover bg-neo-white brutal-border-sm"
            loading="eager"
          />
        </motion.div>
      </div>

      {/* Background Floating Elements */}
      <motion.div 
        className="absolute top-24 left-1/2 -translate-x-1/2 bg-neo-blue brutal-border p-4 hidden xl:block"
        style={{ boxShadow: 'var(--shadow-brutal)' }}
        animate={{ y: [0, -15, 0], rotate: [5, -5, 5] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <Cpu size={32} strokeWidth={2.5} />
      </motion.div>

      <motion.div 
        className="absolute bottom-4 left-10 bg-neo-yellow brutal-border p-4 hidden lg:block"
        style={{ boxShadow: 'var(--shadow-brutal)' }}
        animate={{ y: [0, 15, 0], rotate: [-10, 5, -10] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 15 }}
      >
        <Smartphone size={32} strokeWidth={2.5} />
      </motion.div>
    </section>
  );
};

export default Hero;
