import React from 'react';
import { motion } from 'framer-motion';

const Numbers = () => {
  const stats = [
    { value: '03+', label: 'Years Coding' },
    { value: '05+', label: 'Apps Shipped' },
    { value: '02+', label: 'Startups Built' },
    { value: '100%', label: 'Self-Taught Drive' }
  ];

  return (
    <section className="w-full bg-neo-black text-neo-white brutal-border p-8 md:p-12" style={{ boxShadow: 'var(--shadow-brutal-lg)' }}>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 divide-x-0 md:divide-x-4 divide-neo-white">
        {stats.map((stat, index) => (
          <motion.div 
            key={index} 
            className="flex flex-col items-center justify-center text-center px-4"
            initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", damping: 15, stiffness: 200, delay: index * 0.1 }}
            whileHover={{ scale: 1.1, rotate: 5 }}
          >
            <h3 className="font-display font-black text-4xl md:text-6xl text-neo-yellow">{stat.value}</h3>
            <p className="font-bold text-sm md:text-base uppercase tracking-widest mt-2">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Numbers;
