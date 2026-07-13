import NavBar from './components/NavBar';
import CustomCursor from './components/CustomCursor';
import Hero from './components/Hero';
import Numbers from './components/Numbers';
import CoreCompetencies from './components/CoreCompetencies';
import ProjectsGrid from './components/ProjectsGrid';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import FooterCTA from './components/FooterCTA';

function App() {
  return (
    <div className="min-h-screen bg-neo-white text-neo-black font-body overflow-x-hidden selection:bg-neo-yellow selection:text-neo-black">
      <CustomCursor />
      <NavBar />
      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-12 flex flex-col gap-32">
        <Hero />
        <Numbers />
        <CoreCompetencies />
        <ProjectsGrid />
        <Pricing />
        <FAQ />
      </main>
      <FooterCTA />
    </div>
  );
}

export default App;
