import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const CoreCompetencies = () => {
  const competencies = [
    {
      id: '01',
      title: 'Native Android (Kotlin)',
      description: 'Building highly performant, accessible utility apps using Jetpack Compose and Clean Architecture.',
      color: 'bg-neo-blue'
    },
    {
      id: '02',
      title: 'AI & Data Engineering',
      description: 'Developing LLM-powered applications, contract risk engines, and search visibility pipelines.',
      color: 'bg-neo-pink'
    },
    {
      id: '03',
      title: 'Full Stack Web (React)',
      description: 'Crafting responsive, extreme-performance web applications with Vite, Tailwind, and Node.js.',
      color: 'bg-neo-yellow'
    },
    {
      id: '04',
      title: 'Product UI/UX Design',
      description: 'Designing brutalist, glassmorphic, and high-conversion interfaces focused on user psychology.',
      color: 'bg-neo-white'
    }
  ];

  return (
    <section className="w-full flex flex-col gap-12" id="services">
      <div className="flex flex-col gap-4">
        <span className="inline-block bg-neo-black text-neo-white px-4 py-2 font-bold uppercase w-fit brutal-border">Core Skills</span>
        <h2 className="font-display font-black text-5xl md:text-7xl uppercase tracking-tighter">
          Engineering <br/> <span className="text-neo-blue brutal-border px-4 py-1 bg-neo-white transform rotate-2 inline-block">& Design</span>
        </h2>
      </div>
      
      <div className="flex flex-col gap-6">
        {competencies.map((item, index) => (
          <motion.div 
            key={item.id} 
            className={`group flex flex-col md:flex-row gap-6 md:items-center justify-between p-6 md:p-8 brutal-border ${item.color} relative overflow-hidden`}
            style={{ boxShadow: 'var(--shadow-brutal)' }}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ type: 'spring', damping: 20, stiffness: 100, delay: index * 0.1 }}
            whileHover={{ x: 10, y: -5, boxShadow: '12px 12px 0px 0px rgba(10,10,10,1)' }}
          >
            <div className="flex items-center gap-6 md:w-1/3 relative z-10">
              <span className="font-display font-black text-4xl md:text-5xl text-neo-black opacity-30 group-hover:opacity-100 transition-opacity">{item.id}</span>
              <h3 className="font-display font-black text-2xl md:text-3xl uppercase tracking-tight leading-none">{item.title}</h3>
            </div>
            
            <p className="font-bold text-lg md:text-xl md:w-1/2 border-l-4 border-neo-black pl-4 relative z-10 bg-white/50 md:bg-transparent p-2 md:p-0">
              {item.description}
            </p>
            
            <div className="hidden md:flex w-12 h-12 bg-neo-black rounded-full items-center justify-center text-neo-white transform -rotate-45 group-hover:rotate-0 transition-transform brutal-border-sm relative z-10">
              <ArrowRight strokeWidth={3} />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default CoreCompetencies;
