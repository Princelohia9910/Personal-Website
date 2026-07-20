import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import profileImg from '../assets/profile_real.png';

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
    <section id="about" className="w-full min-h-screen pt-32 pb-32 flex flex-col lg:flex-row items-center justify-between gap-12 relative scroll-mt-28">
      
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
          className="font-display font-black text-7xl md:text-[9.5vw] lg:text-[8.2vw] leading-[0.78] uppercase tracking-tighter flex flex-col items-center lg:items-start w-full scale-y-105 origin-left text-neo-black"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="overflow-hidden w-full"><motion.div variants={itemVariants}>PRINCE</motion.div></div>
          <div className="overflow-hidden flex items-center justify-center lg:justify-start gap-4 w-full">
            <motion.div variants={itemVariants}>LOHIA</motion.div>
          </div>
        </motion.h1>

        {/* Retro OS Compiler Window */}
        <motion.div 
          className="w-full max-w-2xl bg-white brutal-border overflow-hidden text-left mt-2 relative"
          style={{ boxShadow: 'var(--shadow-brutal-lg)' }}
          initial={{ opacity: 0, scale: 0.9, rotate: 1 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ type: "spring", delay: 0.6, stiffness: 150 }}
          whileHover={{
            scale: 1.01,
            boxShadow: '16px 16px 0px 0px rgba(10,10,10,1)'
          }}
        >
          {/* Terminal Header */}
          <div className="bg-neo-black border-b-4 border-neo-black px-4 py-2 flex items-center justify-between font-mono font-bold select-none text-neo-white">
            <span className="text-xs uppercase tracking-wider text-neo-yellow">compiler</span>
            <div className="flex gap-1.5">
              <div className="w-3.5 h-3.5 brutal-border-sm bg-white flex items-center justify-center text-[7px] font-black cursor-pointer text-neo-black">—</div>
              <div className="w-3.5 h-3.5 brutal-border-sm bg-white flex items-center justify-center text-[7px] font-black cursor-pointer text-neo-black">❑</div>
              <div className="w-3.5 h-3.5 brutal-border-sm bg-neo-pink flex items-center justify-center text-[7px] font-black cursor-pointer text-neo-black">×</div>
            </div>
          </div>
          {/* Terminal Body */}
          <div className="p-6 bg-white font-mono text-base md:text-lg lg:text-xl font-bold leading-relaxed text-neo-black">
            Building next-generation digital experiences. From AI contract risk engines to native Android apps, focused on clean architecture and premium design.
          </div>
        </motion.div>

        <motion.div 
          className="flex flex-col sm:flex-row gap-6 mt-4 w-full sm:w-auto px-4 sm:px-0"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <motion.a 
            href="#projects"
            aria-label="View Projects Portfolio"
            whileHover={{ scale: 1.05, x: -4, y: -4, boxShadow: 'var(--shadow-brutal-lg)' }}
            whileTap={{ scale: 0.95, x: 4, y: 4, boxShadow: '0px 0px 0px 0px rgba(10,10,10,1)' }}
            className="w-full sm:w-auto bg-neo-black text-neo-white brutal-border px-8 py-4 font-black uppercase text-xl flex items-center justify-center gap-3 transition-transform text-center"
            style={{ boxShadow: 'var(--shadow-brutal-button)' }}
          >
            View Projects <ArrowRight strokeWidth={4} />
          </motion.a>
          
          <motion.a 
            href="#contact"
            aria-label="Contact Prince Lohia via Email"
            whileHover={{ scale: 1.05, x: -4, y: -4, boxShadow: 'var(--shadow-brutal-lg)' }}
            whileTap={{ scale: 0.95, x: 4, y: 4, boxShadow: '0px 0px 0px 0px rgba(10,10,10,1)' }}
            className="w-full sm:w-auto bg-neo-pink text-neo-black brutal-border px-8 py-4 font-black uppercase text-xl transition-transform text-center cursor-pointer"
            style={{ boxShadow: 'var(--shadow-brutal-button)' }}
          >
            Contact Me
          </motion.a>
        </motion.div>

        {/* Social Action Icon Row */}
        <motion.div 
          className="flex items-center gap-4 mt-6 mb-8 px-4 sm:px-0"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
        >
          <motion.a 
            href="https://www.linkedin.com/in/princelohia9910/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Prince Lohia LinkedIn Profile"
            whileHover={{ scale: 1.1, x: -2, y: -2, boxShadow: 'var(--shadow-brutal-hover)' }}
            whileTap={{ scale: 0.95, x: 2, y: 2, boxShadow: '0px 0px 0px 0px rgba(10,10,10,1)' }}
            className="w-12 h-12 bg-neo-blue text-neo-black brutal-border flex items-center justify-center transition-transform cursor-pointer"
            style={{ boxShadow: 'var(--shadow-brutal-button)' }}
          >
            <svg 
              viewBox="0 0 24 24" 
              fill="currentColor" 
              className="w-6 h-6"
            >
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452z" />
            </svg>
          </motion.a>

          <motion.a 
            href="https://github.com/Princelohia9910"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Prince Lohia GitHub Profile"
            whileHover={{ scale: 1.1, x: -2, y: -2, boxShadow: 'var(--shadow-brutal-hover)' }}
            whileTap={{ scale: 0.95, x: 2, y: 2, boxShadow: '0px 0px 0px 0px rgba(10,10,10,1)' }}
            className="w-12 h-12 bg-neo-yellow text-neo-black brutal-border flex items-center justify-center transition-transform cursor-pointer"
            style={{ boxShadow: 'var(--shadow-brutal-button)' }}
          >
            <svg 
              viewBox="0 0 24 24" 
              fill="currentColor" 
              className="w-6 h-6"
            >
              <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
            </svg>
          </motion.a>
        </motion.div>
      </div>

      {/* Right Column: Profile Image Card */}
      <div className="w-full lg:w-5/12 flex justify-center items-center relative z-10">
        <motion.div 
          className="relative bg-neo-white brutal-border max-w-[320px] sm:max-w-[380px] w-full overflow-hidden"
          style={{ boxShadow: 'var(--shadow-brutal-lg)' }}
          initial={{ opacity: 0, scale: 0.8, rotate: -3 }}
          animate={{ opacity: 1, scale: 1, rotate: 2 }}
          transition={{ type: "spring", stiffness: 120, delay: 0.4 }}
          whileHover={{ 
            scale: 1.03, 
            rotate: 0, 
            boxShadow: '16px 16px 0px 0px rgba(10,10,10,1)' 
          }}
        >
          {/* Retro OS Header bar */}
          <div className="bg-neo-yellow border-b-4 border-neo-black px-4 py-3 flex items-center justify-between font-display font-black select-none">
            <div className="flex gap-2">
              <div className="w-3.5 h-3.5 rounded-full bg-neo-pink brutal-border-sm hover:bg-red-600 transition-colors cursor-pointer flex items-center justify-center text-[7px]" />
              <div className="w-3.5 h-3.5 rounded-full bg-neo-yellow border-2 border-neo-black" />
              <div className="w-3.5 h-3.5 rounded-full bg-neo-blue brutal-border-sm hover:bg-cyan-500 transition-colors cursor-pointer flex items-center justify-center text-[7px]" />
            </div>
            <div className="text-xs uppercase tracking-wider text-neo-black font-bold">prince_lohia.jpg</div>
            <div className="w-4 h-4 flex flex-col justify-center gap-0.5">
              <div className="h-0.5 bg-neo-black w-full" />
              <div className="h-0.5 bg-neo-black w-full" />
              <div className="h-0.5 bg-neo-black w-full" />
            </div>
          </div>

          {/* Photo Content Area */}
          <div className="p-4 bg-neo-white">
            <img 
              src={profileImg} 
              alt="Prince Lohia Portrait" 
              className="w-full h-auto object-cover brutal-border-sm bg-white"
              loading="eager"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
