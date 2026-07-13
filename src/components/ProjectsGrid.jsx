import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import contractShieldImg from '../assets/contract_shield.png';
import samanLogImg from '../assets/saman_log.png';
import apexArtImg from '../assets/apex_art.png';

const ProjectsGrid = () => {
  const projects = [
    {
      id: 1,
      title: 'Contract Shield',
      category: 'AI / SaaS',
      description: 'AI-powered legal tech platform for Indian founders & freelancers. Analyzes contracts, flags hidden liabilities, and breaks down clauses in plain English. Built with Vite, Node.js, and Gemini APIs.',
      tags: ['Vite', 'Node.js', 'n8n', 'Gemini AI'],
      image: contractShieldImg,
      link: 'https://contractshield.in/',
      bgColor: 'bg-neo-blue'
    },
    {
      id: 2,
      title: 'Saman Log',
      category: 'Mobile / Offline',
      description: 'Modern, offline-first Android inventory and sales ledger. Functions as a private digital bahi khata for Indian shopkeepers, persisting all stock data locally.',
      tags: ['Kotlin', 'Jetpack Compose', 'Room DB', 'Hilt'],
      image: samanLogImg,
      link: 'https://play.google.com/store/apps/details?id=com.princelohia.inventorysales',
      bgColor: 'bg-neo-yellow'
    },
    {
      id: 3,
      title: 'Apex Hour',
      category: 'Productivity',
      description: 'Privacy-first automated productivity tracker. Uses accessibility stats to calculate a Goal Alignment Score and logs focus tasks locally.',
      tags: ['Kotlin', 'Jetpack Compose', 'Accessibility Service', 'Room'],
      image: apexArtImg,
      link: 'https://play.google.com/store/apps/details?id=com.princelohia.nexustrack',
      bgColor: 'bg-neo-pink'
    }
  ];

  return (
    <section className="w-full flex flex-col gap-12" id="projects">
      <div className="flex flex-col gap-4">
        <span className="inline-block bg-neo-black text-neo-white px-4 py-2 font-bold uppercase w-fit brutal-border">Selected Work</span>
        <h2 className="font-display font-black text-5xl md:text-7xl uppercase tracking-tighter">
          Products <br/> <span className="text-neo-pink brutal-border px-4 py-1 bg-neo-white transform -rotate-2 inline-block">I've Built</span>
        </h2>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <motion.a 
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            key={project.id} 
            className={`group block ${project.bgColor} brutal-border p-6 flex flex-col gap-6 relative`}
            style={{ boxShadow: 'var(--shadow-brutal-lg)' }}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ type: 'spring', damping: 20, stiffness: 100, delay: index * 0.1 }}
            whileHover={{ y: -10, x: -10, boxShadow: '16px 16px 0px 0px rgba(10,10,10,1)' }}
            whileTap={{ y: 5, x: 5, boxShadow: '0px 0px 0px 0px rgba(10,10,10,1)' }}
          >
            <div className="absolute top-4 right-4 bg-neo-white brutal-border p-2 group-hover:bg-neo-black group-hover:text-neo-white transition-colors z-10">
              <ArrowUpRight size={24} strokeWidth={3} />
            </div>
            
            <div className="w-full h-48 brutal-border bg-neo-white overflow-hidden mt-4 relative">
              <img src={project.image} alt={project.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300 transform group-hover:scale-105" />
            </div>
            
            <div className="flex flex-col gap-4 bg-neo-white brutal-border p-4 h-full">
              <h3 className="font-display font-black text-2xl uppercase tracking-tight">{project.title}</h3>
              <p className="font-bold text-sm flex-grow leading-relaxed">{project.description}</p>
              <div className="flex flex-wrap gap-2 mt-4">
                {project.tags.map(tag => (
                  <span key={tag} className="bg-neo-black text-neo-white text-xs font-bold uppercase px-2 py-1 brutal-border-sm">{tag}</span>
                ))}
              </div>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
};

export default ProjectsGrid;
