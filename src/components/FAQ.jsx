import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: 'Who are you and what do you do?',
      answer: 'I am a product-minded developer specializing in building premium, responsive web applications (React, Next.js, Tailwind CSS) and privacy-first, offline-first Android apps (Kotlin, Jetpack Compose, Room DB).'
    },
    {
      question: 'What is your preferred technology stack?',
      answer: 'For web apps, I build with React, TypeScript, and Tailwind CSS. For Android applications, I write native Kotlin using Jetpack Compose, Room DB, Hilt DI, and WorkManager under clean MVVM architecture.'
    },
    {
      question: 'Are your projects open source?',
      answer: 'Yes! Most of my personal projects (like Saman Log and Apex Hour) are open source or source-available. I build them with a strong focus on absolute data privacy, performance optimizations, and neat user interfaces.'
    },
    {
      question: 'How can we collaborate or get in touch?',
      answer: 'If you want to work on a product together, contribute to my open-source repos, or are looking to hire a full-stack co-founder, feel free to reach out via my email or social links below!'
    }
  ];

  return (
    <section className="w-full flex flex-col md:flex-row gap-12 scroll-mt-28" id="faq">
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
