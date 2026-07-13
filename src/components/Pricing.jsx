import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const Pricing = () => {
  const plans = [
    {
      name: 'Android MVP',
      price: '$2,500+',
      description: 'Native Kotlin Android app from scratch with clean architecture.',
      features: ['Jetpack Compose UI', 'Local/Remote Data Sources', 'Figma to App', 'App Store Submission'],
      color: 'bg-neo-blue',
      popular: false
    },
    {
      name: 'Full Stack Build',
      price: '$4,000+',
      description: 'Complete high-performance web product or AI tool interface.',
      features: ['React & Next.js', 'Backend Integration', 'AI API Hookups', 'Extreme Performance Tuning', 'Analytics Setup'],
      color: 'bg-neo-yellow',
      popular: true
    },
    {
      name: 'Design & Prototype',
      price: '$1,500+',
      description: 'High-conversion brutalist or modern UX/UI design system.',
      features: ['Figma Source Files', 'Interactive Prototypes', 'Design System', 'Unlimited Revisions (2 weeks)'],
      color: 'bg-neo-pink',
      popular: false
    }
  ];

  return (
    <section className="w-full flex flex-col gap-12" id="pricing">
      <div className="flex flex-col gap-4">
        <span className="inline-block bg-neo-black text-neo-white px-4 py-2 font-bold uppercase w-fit brutal-border">Partnerships</span>
        <h2 className="font-display font-black text-5xl md:text-7xl uppercase tracking-tighter">
          Clear Pricing. <br/> <span className="text-neo-yellow brutal-border px-4 py-1 bg-neo-white transform -rotate-1 inline-block">Zero Surprises.</span>
        </h2>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {plans.map((plan, index) => (
          <motion.div 
            key={plan.name} 
            className={`flex flex-col brutal-border p-6 relative ${plan.color} ${plan.popular ? 'md:-translate-y-4' : ''}`}
            style={{ boxShadow: 'var(--shadow-brutal-lg)' }}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ type: 'spring', damping: 20, stiffness: 100, delay: index * 0.1 }}
            whileHover={{ y: plan.popular ? -24 : -10, boxShadow: '20px 20px 0px 0px rgba(10,10,10,1)' }}
          >
            {plan.popular && (
              <div className="absolute -top-4 -right-4 bg-neo-black text-neo-white brutal-border px-4 py-2 font-bold uppercase rotate-6">
                Most Popular
              </div>
            )}
            
            <div className="flex flex-col gap-2 bg-neo-white brutal-border p-6 mb-6">
              <h3 className="font-display font-black text-3xl uppercase tracking-tight">{plan.name}</h3>
              <div className="font-black text-4xl text-neo-black">{plan.price}</div>
              <p className="font-bold text-sm mt-2">{plan.description}</p>
            </div>
            
            <ul className="flex flex-col gap-4 flex-grow mb-8 bg-neo-white brutal-border p-6">
              {plan.features.map(feature => (
                <li key={feature} className="flex items-center gap-3 font-bold">
                  <div className="bg-neo-black text-neo-white p-1 brutal-border-sm">
                    <Check size={16} strokeWidth={4} />
                  </div>
                  {feature}
                </li>
              ))}
            </ul>
            
            <motion.button 
              whileHover={{ scale: 1.05, boxShadow: 'var(--shadow-brutal-button)' }}
              whileTap={{ scale: 0.95, boxShadow: '0px 0px 0px 0px rgba(10,10,10,1)' }}
              className="bg-neo-black text-neo-white brutal-border py-4 font-black uppercase text-xl mt-auto transition-transform"
              style={{ boxShadow: 'var(--shadow-brutal-button)' }}
            >
              Select Plan
            </motion.button>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Pricing;
