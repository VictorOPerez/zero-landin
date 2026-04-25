import AuroraBackground from '../../components/sections/AuroraBackground';
import Nav from '../../components/sections/Nav';
import Hero from '../../components/sections/Hero';
import Problem from '../../components/sections/Problem';
import What from '../../components/sections/What';
import How from '../../components/sections/How';
import Uses from '../../components/sections/Uses';
import Features from '../../components/sections/Features';
import Pricing from '../../components/sections/Pricing';
import FAQ from '../../components/sections/FAQ';
import FinalCta from '../../components/sections/FinalCta';
import Footer from '../../components/sections/Footer';

export default function LandingPage() {
  return (
    <div className="relative min-h-screen overflow-x-hidden" style={{ background: '#07091a' }}>
      <AuroraBackground />
      <Nav />
      <main>
        <Hero />
        <Problem />
        <What />
        <How />
        <Uses />
        <Features />
        <Pricing />
        <FAQ />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
