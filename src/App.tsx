import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Services from './components/Services';
import Materials from './components/Materials';
import Gallery from './components/Gallery';
import { Guarantees, Workflow, CTA, Footer } from './components/InfoBlocks';

export default function App() {
  return (
    <div className="min-h-screen font-sans selection:bg-gold/30 selection:text-emerald-950 overflow-x-hidden">
      <Navigation />
      
      <main>
        <Hero />
        <Services />
        <Materials />
        <Gallery />
        <Guarantees />
        <Workflow />
        <CTA />
      </main>

      <Footer />
    </div>
  );
}
