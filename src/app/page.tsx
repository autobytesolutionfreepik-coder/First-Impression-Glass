import SplashScreen from '@/components/layout/SplashScreen';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import FloatingActions from '@/components/layout/FloatingActions';
import MotionController from '@/components/ui/MotionController';
import HashScroll from '@/components/ui/HashScroll';
import SplitFeature from '@/components/ui/SplitFeature';
import Hero from '@/components/sections/Hero';
import Solutions from '@/components/sections/Solutions';
import Trusted from '@/components/sections/Trusted';
import Features from '@/components/sections/Features';
import Products from '@/components/sections/Products';
import Stairs from '@/components/sections/Stairs';
import Testimonials from '@/components/sections/Testimonials';
import Faq from '@/components/sections/Faq';
import Contact from '@/components/sections/Contact';
import Visualizer from '@/components/visualizer/Visualizer';
import { splits } from '@/data/content';

/** Home page — section order matches Figma "Frame 31" top → bottom. */
export default function HomePage() {
  return (
    <>
      <SplashScreen />
      <Header />
      <main>
        <Hero />
        <Solutions />
        <Trusted />
        <Visualizer />
        <Features />
        <Products />
        <SplitFeature s={splits.accessories} />
        <SplitFeature s={splits.paver} />
        <SplitFeature s={splits.thick} />
        <SplitFeature s={splits.structural} />
        <Stairs />
        <SplitFeature s={splits.diy} />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
      <MotionController />
      <HashScroll />
    </>
  );
}
