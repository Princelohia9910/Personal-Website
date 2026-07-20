import { motion } from 'framer-motion';

const Logo = () => {
  return (
    <motion.div 
      className="relative w-8 h-8 select-none flex-shrink-0"
      whileHover={{ scale: 1.08, rotate: -3 }}
      whileTap={{ scale: 0.95 }}
    >
      {/* Brutalist Shadow Box */}
      <div className="absolute top-[3px] left-[3px] w-full h-full bg-neo-black border-2 border-neo-black" />
      {/* Main Yellow Card containing the SVG lowercase 'p' */}
      <div className="absolute top-0 left-0 w-full h-full bg-neo-yellow border-2 border-neo-black flex items-center justify-center">
        <svg 
          viewBox="0 0 100 100" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg" 
          className="w-[70%] h-[70%] overflow-visible"
        >
          {/* Stem */}
          <line 
            x1="33" 
            y1="28" 
            x2="33" 
            y2="80" 
            stroke="#0A0A0A" 
            strokeWidth="16" 
            strokeLinecap="round" 
          />
          {/* Bowl */}
          <path 
            d="M 33,28 C 55,28 65,36 65,46 C 65,56 55,64 33,64" 
            stroke="#0A0A0A" 
            strokeWidth="16" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
          />
        </svg>
      </div>
    </motion.div>
  );
};

export default Logo;
