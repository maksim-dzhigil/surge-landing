import { useEffect } from 'react';
import Lenis from 'lenis';
import { Toaster } from './components/ui/sonner';
import Navigation from './sections/Navigation';
import Hero from './sections/Hero';
import UseCases from './sections/UseCases';
import HowItWorks from './sections/HowItWorks';
import Philosophy from './sections/Philosophy';
import Architecture from './sections/Architecture';
import Benchmarks from './sections/Benchmarks';
import Pricing from './sections/Pricing';
import ForYouNotForYou from './sections/ForYouNotForYou';
import EarlyAccess from './sections/EarlyAccess';
import Footer from './sections/Footer';

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div style={{ backgroundColor: '#0a0a0f', minHeight: '100vh' }}>
      <Navigation />
      <Hero />
      <UseCases />
      <HowItWorks />
      <Philosophy />
      <Architecture />
      <Benchmarks />
      <Pricing />
      <ForYouNotForYou />
      <EarlyAccess />
      <Footer />
      <Toaster position="bottom-center" />
    </div>
  );
}
