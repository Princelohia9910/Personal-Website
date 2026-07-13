import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: 'Do you design and develop?',
      answer: 'Yes, I handle both. I design in Figma and develop using React/Next.js for web or Kotlin for Android. I ensure pixel-perfect implementation.'
    },
    {
      question: 'What is your typical timeline?',
      answer: 'For an MVP or standard landing page, it usually takes 2-4 weeks. Complex full-stack apps or native Android apps take 1-3 months depending on scope.'
    },
    {
      question: 'Do you work with agencies?',
      answer: 'Absolutely. I offer white-label development and design services for agencies that need a reliable, high-end technical partner.'
    },
    {
      question: 'What if I only need design?',
      answer: 'That works too. We can stick to Figma, creating a robust design system and prototypes that you can hand off to your own dev team.'
    }
  ];

  return (
    <section className="w-full flex flex-col md:flex-row gap-12" id="faq">
      <div className="md:w-1/3 flex flex-col gap-4">
        <span className="inline-block bg-neo-black text-neo-white px-4 py-2 font-bold uppercase w-fit brutal-border">Questions?</span>
        <h2 className="font-display font-black text-5xl md:text-6xl uppercase tracking-tighter">
          FAQ
        </h2>
        <p className="font-bold text-lg mt-4 border-l-4 border-neo-black pl-4">
          Everything you need to know about how I work.
        </p>
      </div>
      
      <div className="md:w-2/3 flex flex-col gap-4">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <motion.div 
              key={index} 
              className={`brutal-border bg-neo-white overflow-hidden ${isOpen ? 'bg-neo-yellow' : ''} transition-colors duration-300`}
              style={{ boxShadow: 'var(--shadow-brutal)' }}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ type: 'spring', damping: 20, stiffness: 100, delay: index * 0.1 }}
            >
              <button 
                className="w-full text-left p-6 flex justify-between items-center focus:outline-none"
                onClick={() => setOpenIndex(isOpen ? null : index)}
              >
                <h3 className="font-display font-black text-xl md:text-2xl uppercase tracking-tight pr-4">{faq.question}</h3>
                <div className={`bg-neo-black text-neo-white p-2 brutal-border-sm transform transition-transform duration-300 ${isOpen ? 'rotate-180 bg-neo-pink' : ''}`}>
                  {isOpen ? <Minus strokeWidth={4} /> : <Plus strokeWidth={4} />}
                </div>
              </button>
              
              <AnimatePresence>
                {isOpen && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 25 }}
                  >
                    <div className="p-6 pt-0 font-bold text-lg border-t-4 border-neo-black bg-neo-white">
                      <div className="pt-4">{faq.answer}</div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default FAQ;
