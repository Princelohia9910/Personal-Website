import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import contractShieldHeroImg from '../assets/contract_shield_hero.png';
import contractShieldFeaturesImg from '../assets/contract_shield_features.png';
import contractShieldComparisonImg from '../assets/contract_shield_comparison.png';
import contractShieldPricingImg from '../assets/contract_shield_pricing.png';
import geoAnalyzerHeroImg from '../assets/geo_analyzer_hero.png';
import geoAnalyzerFeaturesImg from '../assets/geo_analyzer_features.png';
import geoAnalyzerPricingImg from '../assets/geo_analyzer_pricing.png';
import geoAnalyzerWorkflowImg from '../assets/geo_analyzer_workflow.png';
import samanLogScreen1Img from '../assets/saman_log_screen_1.png';
import samanLogScreen2Img from '../assets/saman_log_screen_2.png';
import samanLogScreen3Img from '../assets/saman_log_screen_3.png';
import samanLogScreen4Img from '../assets/saman_log_screen_4.png';
import samanLogScreen5Img from '../assets/saman_log_screen_5.png';
import apexHourScreen1Img from '../assets/apex_hour_screen_1.png';
import apexHourScreen2Img from '../assets/apex_hour_screen_2.png';
import apexHourScreen3Img from '../assets/apex_hour_screen_3.png';
import apexHourScreen4Img from '../assets/apex_hour_screen_4.png';
import apexHourScreen5Img from '../assets/apex_hour_screen_5.png';
import ProjectModal from './ProjectModal';

const CardMobileMockup = ({ src, alt }) => {
  return (
    <div className="relative w-full max-w-[100px] sm:max-w-[130px] aspect-[9/19] bg-neo-black border-4 border-neo-black rounded-[22px] sm:rounded-[28px] overflow-hidden shadow-[4px_4px_0px_0px_rgba(10,10,10,1)] flex flex-col">
      {/* Phone Speaker Notch */}
      <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-10 h-2 bg-neo-black rounded-full z-20 flex items-center justify-center">
        <div className="w-3.5 h-0.5 bg-[#333] rounded-full" />
      </div>
      
      {/* Screen */}
      <div className="flex-1 bg-neo-white overflow-hidden relative rounded-[16px] sm:rounded-[22px] border-2 border-neo-black">
        <img 
          src={src} 
          alt={alt} 
          className="w-full h-full object-contain bg-neo-white"
        />
      </div>
    </div>
  );
};

const projects = [
  {
    id: 1,
    title: 'LLMSEO',
    category: 'SaaS / AI SEO',
    description: 'The SEO tool for the LLM era. Track your brand\'s visibility across ChatGPT, Claude, and Gemini.',
    detailedDescription: [
      'LLMSEO (formerly Geo Analyzer) is a pioneering platform built for the new era of search. Traditional Google SEO is being disrupted by Generative AI engines. This tool audits your brand visibility across top LLMs.',
      'It simulates AI queries, generates a Citation Score, and provides an exact per-engine breakdown of where your brand is mentioned, missed, or hallucinatory.',
      'Designed for agencies and ambitious founders to capture the massive shift in search behavior.'
    ],
    techStack: ['React', 'Next.js', 'LLM APIs', 'Tailwind CSS', 'Node.js', 'Zustand', 'Firebase'],
    link: 'https://llmseo.live/',
    color: 'bg-neo-blue',
    image: geoAnalyzerHeroImg,
    hasRichContent: true,
    images: {
      hero: geoAnalyzerHeroImg,
      features: geoAnalyzerFeaturesImg,
      pricing: geoAnalyzerPricingImg,
      workflow: geoAnalyzerWorkflowImg
    },
    sections: {
      overview: {
        title: "Overview",
        imageKey: "hero",
        content: "LLMSEO is a pioneering platform built for the new era of search. Paste any URL and target keyword to audit your brand mentions, competitor citations, and sentiment across ChatGPT, Gemini, and Claude, then generate direct fixes to rank."
      },
      features: {
        title: "Key Features",
        imageKey: "features",
        content: [
          {
            title: "Visibility Scorecard",
            desc: "Paste URL & keyword to audit visibility metrics across top LLMs instantly."
          },
          {
            title: "LLMSEO Dashboard",
            desc: "Monitor weekly Share of Voice metrics for ChatGPT, Gemini, and Claude."
          },
          {
            title: "Fix Engine",
            desc: "Generate copy-pasteable JSON-LD schemas and SEO copywriting fixes."
          },
          {
            title: "Citation Tracker",
            desc: "Map third-party source citations (G2, Reddit, ProductHunt) used by LLMs."
          },
          {
            title: "Agency Manager",
            desc: "Track client domains and export brand-ready PDF reports."
          }
        ]
      },
      workflow: {
        title: "How It Works",
        imageKey: "workflow",
        content: [
          {
            title: "1. Paste URL & Keywords",
            desc: "Enter your domain to establish the audit comparison baseline."
          },
          {
            title: "2. Scan AI Gaps",
            desc: "Simulates LLM prompts to flag missing or hallucinated brand info."
          },
          {
            title: "3. Deploy Fixes",
            desc: "Generate and embed optimized FAQ schemas directly to your CMS."
          }
        ]
      },
      pricing: {
        title: "Pricing & Plans",
        imageKey: "pricing",
        intro: "LLMSEO implements flexible pricing optimized for founders, indie builders, and marketing agencies, offering trial access to prove value.",
        tiers: [
          { name: "Free Tier", price: "$0", desc: "1 Project, 5 Prompts, Monthly Scans" },
          { name: "Pro Plan", price: "$20/mo", desc: "Unlimited Projects, 100 Prompts, Weekly Scans, Fix Engine" }
        ]
      },
      techStack: {
        title: "Tech Stack",
        content: {
          "Frontend": [
            { name: "React 19", color: "bg-neo-blue" },
            { name: "TypeScript 6", color: "bg-[#3b82f6]" },
            { name: "Tailwind CSS v4.0", color: "bg-[#38bdf8]" },
            { name: "React Router 7", color: "bg-neo-pink" }
          ],
          "Backend": [
            { name: "Cloud Functions Gen 2", color: "bg-[#4CAF50]" },
            { name: "Node.js 22", color: "bg-[#8cc84b]" },
            { name: "TanStack Query", color: "bg-neo-pink" }
          ],
          "Database": [
            { name: "Firebase Firestore", color: "bg-neo-yellow" },
            { name: "Zustand", color: "bg-neo-yellow" }
          ],
          "Integrations": [
            { name: "Vertex AI (Gemini)", color: "bg-[#F57C00]" },
            { name: "Azure OpenAI", color: "bg-[#0078d4]" },
            { name: "AWS Bedrock (Claude)", color: "bg-[#d97706]" },
            { name: "Dodo Payments", color: "bg-[#ff6f00]" }
          ]
        }
      }
    }
  },
  {
    id: 2,
    title: 'Contract Shield',
    category: 'SaaS / Legal Tech',
    description: 'AI-powered legal tech platform for Indian founders & freelancers. Analyzes contracts and flags hidden liabilities.',
    detailedDescription: [
      'Contract Shield is an AI-powered contract analysis platform built specifically for Indian founders, freelancers, MSMEs, and agency owners. It acts as a "contract safety net" to avoid expensive legal reviews.',
      'The engine digests PDFs and DOCX files, providing plain-English explanations while actively flagging risky, hidden, or unfair clauses that could lead to financial exposure.',
      'Currently pre-revenue but post-validation, successfully driving organic attention on LinkedIn through its Freemium initial-scan offering.'
    ],
    techStack: ['HTML/CSS/JS', 'n8n Automation', 'Gemini AI', 'Tailwind CSS', 'Firebase', 'Razorpay'],
    link: 'https://contractshield.in/',
    color: 'bg-neo-yellow',
    image: contractShieldHeroImg,
    hasRichContent: true,
    images: {
      hero: contractShieldHeroImg,
      features: contractShieldFeaturesImg,
      comparison: contractShieldComparisonImg,
      pricing: contractShieldPricingImg
    },
    sections: {
      overview: {
        title: "Overview",
        imageKey: "hero",
        content: "ContractShield is an AI contract analysis and generation tool built for Indian startups and freelancers. Scan legal liabilities under the Indian Contract Act, MSME Act, and DPDP Act."
      },
      features: {
        title: "Key Features",
        imageKey: "features",
        content: [
          {
            title: "AI Risk Redlining",
            desc: "Digests PDFs & DOCX files to flag unfavorable covenants and hidden exposure."
          },
          {
            title: "MSME Act Compliance",
            desc: "Validates payment windows under Section 15/16 of the MSME Development Act."
          },
          {
            title: "Tax Bracket Validation",
            desc: "Audits compliance with local TDS tax bracket clauses (e.g. Section 194J)."
          },
          {
            title: "Non-Compete Audits",
            desc: "Flags trade restrictions violating Section 27 of the Indian Contract Act."
          },
          {
            title: "Watertight Doc Generator",
            desc: "Drafts custom NDAs, Founder Bonds, and Service Agreements in 90 seconds."
          },
          {
            title: "Secure Purchase Engine",
            desc: "Credit payment checkout using Razorpay SDK with Firestore safety rollbacks."
          }
        ]
      },
      comparison: {
        title: "Why ContractShield?",
        imageKey: "comparison",
        intro: "Generic LLM prompts often hallucinate legal advice or miss local statutory nuances. ContractShield uses trained system prompts and structured outputs specific to the Indian legal system."
      },
      pricing: {
        title: "Pricing & Plans",
        imageKey: "pricing",
        intro: "ContractShield implements a transparent, transactional credit model alongside subscription plans optimized for growth.",
        tiers: [
          { name: "Pay As You Go", price: "₹99/unit", desc: "Single contract analysis and AI risk detection" },
          { name: "Standard Plan", price: "₹450/mo", desc: "7 contracts per month, credit rollover" },
          { name: "Professional Plan", price: "₹1,299/mo", desc: "21 contracts per month, 24/7 priority support" }
        ]
      },
      techStack: {
        title: "Tech Stack",
        content: {
          "Frontend": [
            { name: "HTML5 / ES6 Modules", color: "bg-[#e34f26]" },
            { name: "Vanilla CSS3", color: "bg-[#1572b6]" },
            { name: "Vite 5.0", color: "bg-neo-blue" }
          ],
          "Backend": [
            { name: "Node.js (Functions v2)", color: "bg-[#4CAF50]" },
            { name: "Firebase Auth", color: "bg-neo-yellow" },
            { name: "Firebase Storage", color: "bg-[#FFA000]" }
          ],
          "Integrations": [
            { name: "Google Gemini 1.5 Flash", color: "bg-[#F57C00]" },
            { name: "Razorpay SDK", color: "bg-[#0070f3]" },
            { name: "n8n Webhooks", color: "bg-neo-pink" }
          ]
        }
      },
      security: {
        title: "Security & QA",
        content: [
          { tag: "Auth Validation", desc: "Strict server-side request.auth validation gates all api analysis endpoints." },
          { tag: "Quota Safeguard", desc: "Credits are pre-deducted before Gemini calls with automatic rollbacks." },
          { tag: "Clickjacking Shield", desc: "Secured using Content-Security-Policy & X-Frame-Options: DENY." },
          { tag: "Accessibility Audits", desc: "Descriptive ARIA labels on all forms and interactive dashboard cards." }
        ]
      }
    }
  },
  {
    id: 3,
    title: 'Saman Log',
    category: 'Mobile App / Utilities',
    description: 'Modern, offline-first Android inventory and sales ledger. Functions as a private digital bahi khata for Indian shopkeepers.',
    detailedDescription: [
      'Saman Log is a modern, offline-first Android application designed for inventory and sales management. It serves as a digital "bahi khata" (ledger) for Indian retailers needing robust, local-only stock tracking.',
      'The architecture ensures absolute privacy. Utilizing Room Database, all user-entered inventory data is encrypted at rest and never touches a cloud server.',
      'Features rapid quantity control, category fuzz-searching, and usage monitoring without any hidden telemetry or advertising trackers.'
    ],
    techStack: ['Kotlin', 'Jetpack Compose', 'Room DB', 'Hilt', 'MVVM'],
    link: 'https://play.google.com/store/apps/details?id=app.prince.samanlog',
    color: 'bg-neo-pink',
    image: samanLogScreen1Img,
    hasRichContent: true,
    images: {
      hero: samanLogScreen1Img,
      heroSub: samanLogScreen2Img,
      features: samanLogScreen2Img,
      featuresSub: samanLogScreen3Img,
      workflow: samanLogScreen3Img,
      workflowSub: samanLogScreen4Img,
      pricing: samanLogScreen4Img,
      pricingSub: samanLogScreen5Img
    },
    sections: {
      overview: {
        title: "Overview",
        imageKey: "hero",
        content: "Saman Log is a private, offline-first Android inventory ledger designed as a digital bahi khata for Indian shopkeepers. Track sales, inventory, and transaction reports completely offline with 100% privacy."
      },
      features: {
        title: "Key Features",
        imageKey: "features",
        content: [
          {
            title: "Inventory Sales Tracking",
            desc: "Log sales and use actions from single-tap item cards with auto stock reductions."
          },
          {
            title: "Local Database Security",
            desc: "Stores and encrypts all inventory ledger data on-device using Room Components."
          },
          {
            title: "Advanced Ledger Filters",
            desc: "Filter stock transactions by custom periods, folder names, or item tags."
          },
          {
            title: "Bahi Khata System",
            desc: "Designed specifically to function as a robust digital ledger offline."
          }
        ]
      },
      workflow: {
        title: "Reports & Analytics",
        imageKey: "workflow",
        content: [
          {
            title: "Sales Report Selector",
            desc: "Select time bounds (day, week, month, year) to generate clean turnover cards."
          },
          {
            title: "Inventory Stats Summary",
            desc: "Calculates total units sold, turnover velocity, and active stock values."
          },
          {
            title: "Top Category Performance",
            desc: "Ranks top-selling items and folder categories to help optimize stock levels."
          }
        ]
      },
      pricing: {
        title: "Architecture",
        imageKey: "pricing",
        intro: "Saman Log is engineered with robust, decoupled Android structures for extreme speed and local-first reliability.",
        tiers: [
          { name: "Local Room DB", price: "SQLite v3", desc: "Room database architecture with foreign keys and cascade deletes" },
          { name: "Hilt DI Modules", price: "Dependency Injection", desc: "ViewModel and repository configuration scoped cleanly via Hilt" },
          { name: "Asynchronous Flow", price: "Kotlin Flows", desc: "Reactive data streams for real-time UI data refreshes" }
        ]
      },
      techStack: {
        title: "Tech Stack",
        content: {
          "UI Core": [
            { name: "Kotlin", color: "bg-neo-blue" },
            { name: "Jetpack Compose", color: "bg-[#38bdf8]" },
            { name: "Material 3", color: "bg-neo-pink" }
          ],
          "Data Layer": [
            { name: "Room Database", color: "bg-[#4CAF50]" },
            { name: "Hilt DI", color: "bg-neo-yellow" }
          ],
          "Architecture": [
            { name: "MVVM Pattern", color: "bg-[#FFA000]" },
            { name: "Clean Architecture", color: "bg-[#F57C00]" }
          ]
        }
      }
    }
  },
  {
    id: 4,
    title: 'Apex Hour',
    category: 'Mobile App / Productivity',
    description: 'Privacy-first automated productivity tracker. Uses accessibility stats to calculate a Goal Alignment Score.',
    detailedDescription: [
      'Apex Hour is a zero-cost, privacy-first Android productivity app. It silently analyzes a user\'s daily habits to generate a holistic "Goal Alignment Score", bridging the gap between ambition and execution.',
      'Unlike manual trackers, it leverages Android Accessibility Services and Usage Stats to automatically log app usage durations across predefined vectors (Productive, Entertainment, etc).',
      'Engineered with a strict local-only philosophy—data is processed completely offline via Kotlin Coroutines with zero external tracking.'
    ],
    techStack: ['Kotlin', 'Accessibility APIs', 'Jetpack Compose', 'Room DB'],
    link: 'https://play.google.com/store/apps/details?id=app.apexhour',
    color: 'bg-neo-white',
    image: apexHourScreen1Img,
    hasRichContent: true,
    images: {
      hero: apexHourScreen1Img,
      heroSub: apexHourScreen2Img,
      features: apexHourScreen2Img,
      featuresSub: apexHourScreen3Img,
      workflow: apexHourScreen3Img,
      workflowSub: apexHourScreen4Img,
      pricing: apexHourScreen4Img,
      pricingSub: apexHourScreen5Img
    },
    sections: {
      overview: {
        title: "Overview",
        imageKey: "hero",
        content: "Apex Hour is a privacy-first Android habit tracker that logs daily app usages automatically using system accessibility service events to calculate productivity scores."
      },
      features: {
        title: "Key Features",
        imageKey: "features",
        content: [
          {
            title: "Accessibility Tracker",
            desc: "Logs app state changes using local Accessibility Service nodes without database syncing."
          },
          {
            title: "Goal Alignment Score",
            desc: "Scores productivity dynamically by mapping active application package targets."
          },
          {
            title: "Foreground Monitor",
            desc: "Runs background tracking operations safely via system notifications."
          },
          {
            title: "Database Cleanup Scheduler",
            desc: "Purges legacy tracking reports periodically using WorkManager cleanup jobs."
          }
        ]
      },
      workflow: {
        title: "Onboarding Flow",
        imageKey: "workflow",
        content: [
          {
            title: "1. Enable Accessibility",
            desc: "Guides user through Android system pages to activate package-tracking configurations."
          },
          {
            title: "2. Assign App Categories",
            desc: "Map local applications to target categories (productive vs entertainment)."
          },
          {
            title: "3. Monitor Daily Habits",
            desc: "Aggregates usage durations and renders custom charts in the timeline dashboard."
          }
        ]
      },
      pricing: {
        title: "Architecture",
        imageKey: "pricing",
        intro: "Apex Hour is engineered with offline-first Kotlin code structures to protect user habits from data leaks.",
        tiers: [
          { name: "Async Scheduler", price: "WorkManager", desc: "Triggers daily database purges and background analytics calculations" },
          { name: "Habit Engine", price: "Accessibility Service", desc: "Detects active package components and updates timeline records safely" },
          { name: "Preference Storage", price: "DataStore", desc: "Jetpack DataStore for async settings keys with no memory leaks" }
        ]
      },
      techStack: {
        title: "Tech Stack",
        content: {
          "UI Core": [
            { name: "Kotlin", color: "bg-neo-blue" },
            { name: "Jetpack Compose", color: "bg-[#38bdf8]" }
          ],
          "Services": [
            { name: "Accessibility APIs", color: "bg-neo-pink" },
            { name: "Foreground Services", color: "bg-[#FFA000]" }
          ],
          "Data & Jobs": [
            { name: "Room Database", color: "bg-[#4CAF50]" },
            { name: "WorkManager", color: "bg-neo-yellow" },
            { name: "Preferences DataStore", color: "bg-[#F57C00]" }
          ],
          "DI Framework": [
            { name: "Hilt DI", color: "bg-neo-pink" }
          ]
        }
      }
    }
  }
];

const ProjectsGrid = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="py-20 relative bg-neo-white scroll-mt-28">
      <div className="absolute top-0 left-0 w-full h-8 bg-neo-black -translate-y-full brutal-border-b" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <motion.div 
          className="mb-16 inline-block bg-neo-black text-neo-white brutal-border px-6 py-3"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display font-black text-3xl uppercase tracking-widest">Selected Work</h2>
        </motion.div>

        <div className="mb-20 text-center sm:text-left select-none">
          <h3 className="font-display font-black text-6xl md:text-8xl lg:text-[9vw] leading-none uppercase tracking-tighter text-neo-black">
            Products <br/>
            <span 
              className="text-neo-blue bg-neo-black px-6 py-2 inline-block brutal-border -rotate-2 mt-3" 
              style={{ boxShadow: 'var(--shadow-brutal)' }}
            >
              I've Built
            </span>
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {projects.map((project, index) => {
            const isMobileApp = project.category?.toLowerCase().includes('mobile') || project.category?.toLowerCase().includes('android');
            
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: index * 0.1, type: "spring", stiffness: 100 }}
                className={`brutal-border group cursor-pointer ${project.color}`}
                style={{ boxShadow: 'var(--shadow-brutal-lg)' }}
                whileHover={{ 
                  scale: 1.02, 
                  rotate: index % 2 === 0 ? 1 : -1,
                  boxShadow: '16px 16px 0px 0px rgba(10,10,10,1)' 
                }}
                whileTap={{ scale: 0.98, boxShadow: '0px 0px 0px 0px rgba(10,10,10,1)' }}
                onClick={() => setSelectedProject(project)}
              >
                {/* Card Image Area */}
                <div className="border-b-4 border-neo-black p-4 sm:p-6 lg:p-8 bg-neo-white h-[300px] sm:h-[400px] flex items-center justify-center overflow-hidden relative dotted-grid">
                  <motion.div 
                    className="absolute top-4 right-4 bg-neo-white brutal-border-sm p-2 z-20 group-hover:bg-neo-yellow transition-colors"
                    whileHover={{ scale: 1.1 }}
                  >
                    <ArrowUpRight size={24} strokeWidth={3} />
                  </motion.div>
                  
                  {isMobileApp ? (
                    <div className="flex gap-4 sm:gap-6 items-center justify-center w-full h-full relative z-10 pt-4">
                      <div className="-mt-8 transition-transform duration-500 group-hover:-translate-y-2">
                        <CardMobileMockup src={project.images.hero} alt={`${project.title} screen 1`} />
                      </div>
                      <div className="mt-8 transition-transform duration-500 group-hover:translate-y-2">
                        <CardMobileMockup src={project.images.heroSub} alt={`${project.title} screen 2`} />
                      </div>
                    </div>
                  ) : (
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover sm:object-contain brutal-border-sm transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  )}
                </div>
                
                {/* Card Details */}
                <div className="p-6 sm:p-8 bg-neo-white transition-colors duration-300 group-hover:bg-transparent">
                  <h4 className="font-display font-black text-2xl sm:text-3xl mb-4 uppercase">{project.title}</h4>
                  <p className="font-bold text-neo-black/80 mb-6 line-clamp-3 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.slice(0, 3).map(tech => (
                      <span key={tech} className="bg-neo-black text-neo-white font-bold text-xs px-2 py-1 uppercase tracking-wider">
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 3 && (
                      <span className="bg-neo-black text-neo-white font-bold text-xs px-2 py-1 uppercase tracking-wider">
                        +{project.techStack.length - 3} MORE
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <ProjectModal 
        project={selectedProject} 
        isOpen={!!selectedProject} 
        onClose={() => setSelectedProject(null)} 
      />
    </section>
  );
};

export default ProjectsGrid;
