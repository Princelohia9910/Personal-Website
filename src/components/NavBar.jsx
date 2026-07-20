import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';
import Logo from './Logo';

const NavBar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about', color: 'hover:bg-neo-yellow' },
    { name: 'Services', href: '#services', color: 'hover:bg-neo-blue' },
    { name: 'Projects', href: '#projects', color: 'hover:bg-neo-pink' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'py-4' : 'py-8'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <motion.div 
          className="bg-white brutal-border p-4 flex justify-between items-center bg-neo-white"
          style={{ boxShadow: 'var(--shadow-brutal)' }}
        >
          <div className="flex items-center gap-4 font-display font-bold text-2xl tracking-tighter uppercase select-none">
            <Logo />
            <span>PRINCE</span>
          </div>

          <ul className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a href={link.href} className={`px-2 lg:px-4 py-2 font-bold uppercase text-sm border-2 border-transparent hover:border-neo-black ${link.color} transition-colors rounded-sm`}>
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4">
            <motion.a 
              href="#contact"
              whileHover={{ scale: 1.05, x: -2, y: -2, boxShadow: 'var(--shadow-brutal-hover)' }}
              whileTap={{ scale: 0.95, x: 2, y: 2, boxShadow: '0px 0px 0px 0px rgba(10,10,10,1)' }}
              className="hidden md:flex items-center gap-2 bg-neo-yellow brutal-border px-4 lg:px-6 py-2 font-bold uppercase text-sm whitespace-nowrap transition-transform cursor-pointer"
              style={{ boxShadow: 'var(--shadow-brutal-button)' }}
            >
              Let's Talk <ArrowRight size={16} strokeWidth={3} />
            </motion.a>
            
            <button 
              className="md:hidden bg-neo-blue brutal-border p-2 transition-transform active:translate-y-1 active:translate-x-1"
              style={{ boxShadow: 'var(--shadow-brutal-button)' }}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X strokeWidth={3} /> : <Menu strokeWidth={3} />}
            </button>
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            className="absolute top-full left-4 right-4 mt-4 bg-neo-white brutal-border p-6 flex flex-col gap-4 origin-top"
            style={{ boxShadow: 'var(--shadow-brutal-lg)' }}
            initial={{ opacity: 0, scaleY: 0 }}
            animate={{ opacity: 1, scaleY: 1 }}
            exit={{ opacity: 0, scaleY: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
          >
            <ul className="flex flex-col gap-2 text-center">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href} 
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-4 font-bold uppercase text-xl brutal-border bg-neo-white hover:bg-neo-yellow active:bg-neo-blue transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
              <li>
                <a 
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full mt-4 flex justify-center items-center gap-2 bg-neo-yellow brutal-border py-4 font-bold uppercase text-xl active:translate-y-1 active:translate-x-1 transition-transform text-center cursor-pointer"
                >
                  Let's Talk <ArrowRight strokeWidth={3} />
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default NavBar;
