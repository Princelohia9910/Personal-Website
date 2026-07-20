import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Code2 } from 'lucide-react';

const BrowserMockup = ({ src, alt, url }) => {
  return (
    <div className="w-full h-full flex items-center justify-center p-2 sm:p-4">
      <div className="w-full max-w-full max-h-full aspect-[16/10] flex flex-col bg-neo-white brutal-border shadow-[6px_6px_0px_0px_rgba(10,10,10,1)] lg:shadow-[10px_10px_0px_0px_rgba(10,10,10,1)] rounded-lg overflow-hidden">
        {/* Header bar */}
        <div className="flex-none bg-[#f1f1f1] border-b-2 border-neo-black px-3 py-2 flex items-center gap-1.5 select-none">
          <div className="w-3 h-3 rounded-full bg-neo-pink border border-neo-black" />
          <div className="w-3 h-3 rounded-full bg-neo-yellow border border-neo-black" />
          <div className="w-3 h-3 rounded-full bg-[#4CAF50] border border-neo-black" />
          <div className="ml-3 flex-1 max-w-[200px] sm:max-w-xs bg-neo-white border border-neo-black rounded px-2 py-0.5 text-[9px] font-bold text-neo-black/60 truncate">
            {url || "https://localhost:3000"}
          </div>
        </div>
        {/* Content area */}
        <div className="flex-1 min-h-0 bg-[#fafafa] relative overflow-hidden flex items-center justify-center p-2">
          <img 
            src={src} 
            alt={alt} 
            className="w-full h-full object-contain brutal-border-sm"
          />
        </div>
      </div>
    </div>
  );
};

const MobileMockup = ({ src, alt }) => {
  return (
    <div className="w-full h-full flex items-center justify-center p-2">
      <div className="relative w-full max-w-[200px] sm:max-w-[240px] aspect-[9/19] bg-neo-black border-4 border-neo-black rounded-[28px] sm:rounded-[36px] overflow-hidden shadow-[6px_6px_0px_0px_rgba(10,10,10,1)] flex flex-col">
        {/* Phone Speaker Notch */}
        <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-12 h-2.5 bg-neo-black rounded-full z-20 flex items-center justify-center">
          <div className="w-4 h-0.5 bg-[#333] rounded-full" />
        </div>
        
        {/* Screen */}
        <div className="flex-1 bg-neo-white overflow-hidden relative rounded-[22px] sm:rounded-[28px] border-2 border-neo-black">
          <img 
            src={src} 
            alt={alt} 
            className="w-full h-full object-contain bg-neo-white"
          />
        </div>
      </div>
    </div>
  );
};

const ProjectModal = ({ project, isOpen, onClose }) => {
  // Cache the project data to prevent null reference errors during Framer Motion exit animations
  const [activeProject, setActiveProject] = useState(project);
  const [activeTab, setActiveTab] = useState('overview');
  const modalRef = useRef(null);
  const detailsRef = useRef(null);

  // Update state during render to preserve the previous project during exit animations
  if (project && project.id !== activeProject?.id) {
    setActiveProject(project);
    setActiveTab('overview');
  }

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Scroll details pane and modal top on tab change
  useEffect(() => {
    if (detailsRef.current) {
      detailsRef.current.scrollTo({ top: 0, behavior: 'instant' });
    }
    if (modalRef.current) {
      modalRef.current.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [activeTab]);

  // Keyboard Focus Trapping, Esc close, and Focus Restoration
  useEffect(() => {
    if (!isOpen) return;

    const modalElement = modalRef.current;
    if (!modalElement) return;

    // Save previous active element to restore focus on close
    const previousActiveElement = document.activeElement;

    // Select all focusable elements
    const focusableSelectors = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
    const focusableElements = modalElement.querySelectorAll(focusableSelectors);
    
    // Focus the first element (close button) initially
    if (focusableElements.length > 0) {
      focusableElements[0].focus();
    }

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }

      if (e.key !== 'Tab') return;

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (e.shiftKey) {
        // Shift + Tab: if active is first, wrap to last
        if (document.activeElement === firstElement) {
          lastElement.focus();
          e.preventDefault();
        }
      } else {
        // Tab: if active is last, wrap to first
        if (document.activeElement === lastElement) {
          firstElement.focus();
          e.preventDefault();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (previousActiveElement && typeof previousActiveElement.focus === 'function') {
        previousActiveElement.focus();
      }
    };
  }, [isOpen, onClose]);

  if (!activeProject) return null;

  const renderPreviewPane = () => {
    const section = activeProject.sections[activeTab];
    const imageKey = section?.imageKey || 'hero';
    const tabImage = activeProject.images?.[imageKey] || activeProject.image;
    const isMobileApp = activeProject.category?.toLowerCase().includes('mobile') || activeProject.category?.toLowerCase().includes('android');

    return (
      <div className="w-full lg:w-[55%] border-b-4 lg:border-b-0 lg:border-r-4 border-neo-black bg-[#faf8f5] relative overflow-hidden flex items-center justify-center p-4 sm:p-6 lg:p-8">
        {/* Pattern overlay for image background */}
        <div className="absolute inset-0 opacity-[0.08]" style={{ backgroundSize: '16px 16px', backgroundImage: 'radial-gradient(circle, #000 1.5px, transparent 1.5px)' }} />
        
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 15, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.25 }}
          className="relative z-10 w-full h-full flex items-center justify-center"
        >
          {isMobileApp ? (
            <MobileMockup src={tabImage} alt={`${activeProject.title} screenshot`} />
          ) : (
            <BrowserMockup src={tabImage} alt={`${activeProject.title} browser mockup`} url={activeProject.link} />
          )}
        </motion.div>
      </div>
    );
  };

  const renderDetailsPane = () => {
    const section = activeProject.sections[activeTab];
    if (!section) return null;

    switch (activeTab) {
      case 'overview':
        return (
          <div className="flex-1 flex flex-col justify-between h-full min-h-[400px] lg:min-h-0">
            <div>
              <div className="inline-block bg-neo-black text-neo-white px-3 py-1 font-bold uppercase tracking-widest text-xs sm:text-sm mb-4">
                {activeProject.category}
              </div>
              <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tighter leading-none mb-6">
                {activeProject.title}
              </h2>
              <p className="text-lg sm:text-xl leading-relaxed mb-6 font-bold text-neo-black/95">
                {section.content}
              </p>
              
              <div className="mb-8">
                <h3 className="font-display font-black text-sm uppercase tracking-wider text-neo-black/60 mb-3">Key Technologies</h3>
                <div className="flex flex-wrap gap-2">
                  {activeProject.techStack.map(tech => (
                    <span key={tech} className="bg-neo-white brutal-border-sm px-3 py-1 font-bold text-xs uppercase shadow-[2px_2px_0px_0px_rgba(10,10,10,1)]">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            
            {/* CTA */}
            <motion.div initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }} className="mt-auto pt-6">
              <a 
                href={activeProject.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit live website for ${activeProject.title}`}
                className={`w-full ${activeProject.color} brutal-border p-5 flex items-center justify-between group hover:bg-neo-black hover:text-neo-white transition-colors active:translate-y-1 active:translate-x-1 focus-visible:outline-dashed focus-visible:outline-4 focus-visible:outline-neo-black focus-visible:outline-offset-2 cursor-pointer`}
                style={{ boxShadow: 'var(--shadow-brutal-button)' }}
              >
                <span className="font-black uppercase text-lg sm:text-xl">Visit Live Project</span>
                <svg className="w-6 h-6 sm:w-8 sm:h-8 transform group-hover:scale-110 group-hover:rotate-12 transition-transform" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"></path>
                </svg>
              </a>
            </motion.div>
          </div>
        );

      case 'features':
      case 'workflow':
        return (
          <div className="flex flex-col h-full">
            <h2 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-widest border-b-4 border-neo-black pb-2 mb-6">
              {section.title}
            </h2>
            <div className="space-y-4">
              {section.content.map((feature, idx) => {
                const colors = ['bg-neo-blue/10', 'bg-neo-yellow/10', 'bg-neo-pink/10'];
                const cardColor = colors[idx % colors.length];
                return (
                  <div key={idx} className={`p-4 brutal-border-sm ${cardColor} hover:translate-x-1 transition-transform`}>
                    <h4 className="font-display font-black text-base sm:text-lg uppercase mb-1">{feature.title || feature.tag}</h4>
                    <p className="text-xs sm:text-sm font-semibold text-neo-black/80">{feature.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        );

      case 'comparison':
        return (
          <div className="flex flex-col h-full">
            <h2 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-widest border-b-4 border-neo-black pb-2 mb-4">
              {section.title}
            </h2>
            <p className="text-sm sm:text-base font-bold text-neo-black/70 leading-relaxed mb-6">
              {section.intro}
            </p>
            <div className="space-y-3">
              <div className="p-3 brutal-border-sm bg-[#5CE1E6]/10">
                <span className="font-display font-black text-sm uppercase block mb-1">Tailored for Indian Law</span>
                <span className="text-xs font-semibold text-neo-black/70">Complies with the MSME Act, DPDP Act, and Section 194J TDS tax brackets.</span>
              </div>
              <div className="p-3 brutal-border-sm bg-[#FFDE59]/10">
                <span className="font-display font-black text-sm uppercase block mb-1">Precision Prompts</span>
                <span className="text-xs font-semibold text-neo-black/70">Trained system guidelines avoid legal hallucinations typical of generic AI.</span>
              </div>
              <div className="p-3 brutal-border-sm bg-[#FF5757]/10">
                <span className="font-display font-black text-sm uppercase block mb-1">Founders & Freelancers First</span>
                <span className="text-xs font-semibold text-neo-black/70">No retainer fees, just pay-per-scan credit models built for Indian pricing.</span>
              </div>
            </div>
          </div>
        );

      case 'pricing':
        return (
          <div className="flex flex-col h-full justify-between">
            <div>
              <h2 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-widest border-b-4 border-neo-black pb-2 mb-4">
                {section.title || "Pricing Models"}
              </h2>
              <p className="text-xs sm:text-sm font-bold text-neo-black/60 mb-6">{section.intro}</p>
              
              <div className="space-y-3">
                {section.tiers.map((tier, idx) => {
                  const colors = ['bg-neo-yellow/20', 'bg-neo-blue/20', 'bg-neo-pink/20'];
                  const bgColor = colors[idx % colors.length];
                  return (
                    <div key={idx} className="p-3 brutal-border-sm bg-neo-white flex items-center justify-between shadow-[2px_2px_0px_0px_rgba(10,10,10,1)]">
                      <div>
                        <span className="font-display font-black text-sm uppercase block">{tier.name}</span>
                        <span className="text-xs font-semibold text-neo-black/60">{tier.desc}</span>
                      </div>
                      <span className={`font-display font-black text-sm sm:text-base ${bgColor} px-2 py-0.5 brutal-border-sm whitespace-nowrap`}>
                        {tier.price}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        );

      case 'techStack':
        return (
          <div className="flex flex-col h-full">
            <h2 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-widest border-b-4 border-neo-black pb-2 mb-6">
              Tech Stack
            </h2>
            <div className="space-y-4">
              {Object.keys(section.content).map((category) => (
                <div key={category} className="p-4 brutal-border bg-neo-white shadow-[4px_4px_0px_0px_rgba(10,10,10,1)]">
                  <h3 className="font-display font-black text-sm uppercase mb-3 border-b-2 border-neo-black pb-1">
                    {category}
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {section.content[category].map((tech) => (
                      <span 
                        key={tech.name} 
                        className={`${tech.color} text-neo-black brutal-border-sm px-2.5 py-1 font-bold text-[10px] sm:text-xs uppercase shadow-[1px_1px_0px_0px_rgba(10,10,10,1)]`}
                      >
                        {tech.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'security':
        return (
          <div className="flex flex-col h-full">
            <h2 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-widest border-b-4 border-neo-black pb-2 mb-6">
              Security Standards
            </h2>
            <div className="space-y-3">
              {section.content.map((item, idx) => {
                const colors = ['bg-[#5CE1E6]', 'bg-[#FFDE59]', 'bg-[#FF5757]', 'bg-[#4CAF50]'];
                const badgeColor = colors[idx % colors.length];
                return (
                  <div key={idx} className="p-4 brutal-border bg-neo-white shadow-[4px_4px_0px_0px_rgba(10,10,10,1)] flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`px-2 py-0.5 brutal-border-sm ${badgeColor} font-display font-black text-[10px] sm:text-xs uppercase shadow-[1px_1px_0px_0px_rgba(10,10,10,1)]`}>
                          {item.tag}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm font-semibold text-neo-black/85 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const renderContent = () => {
    if (activeProject.hasRichContent) {
      return (
        <div className="flex-1 flex flex-col lg:flex-row overflow-y-auto lg:overflow-hidden bg-neo-white">
          {renderPreviewPane()}
          <div 
            ref={detailsRef}
            className="w-full lg:w-[45%] p-6 sm:p-8 lg:p-10 bg-neo-white overflow-y-auto flex flex-col"
          >
            {renderDetailsPane()}
          </div>
        </div>
      );
    }

    const isMobileApp = activeProject.category?.toLowerCase().includes('mobile') || activeProject.category?.toLowerCase().includes('android');
    return (
      <div className="flex-1 flex flex-col lg:flex-row overflow-y-auto lg:overflow-hidden bg-neo-white">
        {/* Image/Mockup Section */}
        <div className="w-full lg:w-[55%] border-b-4 lg:border-b-0 lg:border-r-4 border-neo-black bg-[#faf8f5] relative overflow-hidden flex items-center justify-center p-4 sm:p-6 lg:p-8">
          <div className="absolute inset-0 opacity-[0.08]" style={{ backgroundSize: '16px 16px', backgroundImage: 'radial-gradient(circle, #000 1.5px, transparent 1.5px)' }} />
          <div className="relative z-10 w-full h-full flex items-center justify-center">
            {isMobileApp ? (
              <MobileMockup src={activeProject.image} alt={activeProject.title} />
            ) : (
              <BrowserMockup src={activeProject.image} alt={activeProject.title} url={activeProject.link} />
            )}
          </div>
        </div>
        
        {/* Details Section */}
        <div ref={detailsRef} className="w-full lg:w-[45%] p-6 sm:p-8 lg:p-10 bg-neo-white overflow-y-auto flex flex-col justify-between">
          <div>
            <div className="inline-block bg-neo-black text-neo-white px-3 py-1 font-bold uppercase tracking-widest text-xs sm:text-sm mb-4">
              {activeProject.category}
            </div>
            <h2 id="modal-title" className="font-display font-black text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tighter leading-none mb-6">
              {activeProject.title}
            </h2>
            
            <div id="modal-description" className="mb-6 font-bold text-neo-black/90 space-y-4">
              <h3 className="flex items-center gap-2 border-b-4 border-neo-black pb-2 mb-4 text-xl sm:text-2xl uppercase font-display font-black">
                Use Case & Methodology
              </h3>
              {activeProject.detailedDescription.map((paragraph, idx) => (
                <p key={idx} className="text-sm sm:text-base leading-relaxed">{paragraph}</p>
              ))}
            </div>

            <div className="mb-8">
              <h3 className="flex items-center gap-2 border-b-4 border-neo-black pb-2 mb-4 text-xl sm:text-2xl uppercase font-display font-black">
                <Code2 strokeWidth={3} size={24} /> Tech Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {activeProject.techStack.map(tech => (
                  <span key={tech} className="bg-neo-white brutal-border-sm px-3 py-1.5 font-bold text-xs uppercase shadow-[2px_2px_0px_0px_rgba(10,10,10,1)]">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="mt-auto pt-6">
            <a 
              href={activeProject.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit live website for ${activeProject.title}`}
              className={`w-full ${activeProject.color} brutal-border p-5 flex items-center justify-between group hover:bg-neo-black hover:text-neo-white transition-colors active:translate-y-1 active:translate-x-1 focus-visible:outline-dashed focus-visible:outline-4 focus-visible:outline-neo-black focus-visible:outline-offset-2`}
              style={{ boxShadow: 'var(--shadow-brutal-button)' }}
            >
              <span className="font-black uppercase text-lg sm:text-xl">Visit Live Project</span>
              <ExternalLink size={28} strokeWidth={3} className="transform group-hover:scale-110 group-hover:rotate-12 transition-transform" />
            </a>
          </motion.div>
        </div>
      </div>
    );
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 lg:p-12">
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-neo-black/80 backdrop-blur-sm cursor-pointer"
          />

          {/* Modal Content */}
          <motion.div 
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            aria-describedby="modal-description"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className={`relative w-full max-w-7xl h-[90vh] lg:h-[80vh] min-h-[600px] max-h-[850px] overflow-y-auto lg:overflow-hidden bg-neo-white brutal-border ${activeProject.color} flex flex-col shadow-[16px_16px_0px_0px_rgba(10,10,10,1)] lg:shadow-[24px_24px_0px_0px_rgba(10,10,10,1)]`}
          >
            {/* Close Button */}
            <button 
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-4 right-4 z-50 bg-neo-white brutal-border p-2 hover:bg-neo-pink hover:text-neo-white active:translate-y-1 active:translate-x-1 transition-all focus-visible:outline-dashed focus-visible:outline-4 focus-visible:outline-neo-black focus-visible:outline-offset-2 cursor-pointer"
            >
              <X className="w-6 h-6 sm:w-8 sm:h-8" strokeWidth={3} />
            </button>

            {activeProject.hasRichContent && (
              /* Neobrutalist Tab bar */
              <div className="flex-none flex overflow-x-auto scrollbar-none border-b-4 border-neo-black bg-neo-white md:pr-16">
                <div className="flex min-w-max">
                  {Object.keys(activeProject.sections).map((key) => {
                    const isSelected = activeTab === key;
                    return (
                      <button
                        key={key}
                        onClick={() => setActiveTab(key)}
                        aria-label={`View ${activeProject.sections[key].title} details`}
                        className={`px-4 sm:px-6 py-4 font-display font-black text-xs sm:text-sm uppercase tracking-wider border-r-4 border-neo-black transition-colors focus-visible:outline-dashed focus-visible:outline-4 focus-visible:outline-neo-black cursor-pointer whitespace-nowrap
                          ${isSelected ? `${activeProject.color} text-neo-black font-black` : 'bg-neo-white text-neo-black hover:bg-neo-black hover:text-neo-white'}
                      `}
                      >
                        {activeProject.sections[key].title}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {renderContent()}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
