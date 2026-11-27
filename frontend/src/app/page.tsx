import Approach from '@/components/landing/Approach';
import CalendarRates from '@/components/landing/CalendarRates';
import Contact from '@/components/landing/Contact';
import Expectancy from '@/components/landing/Expectancy';
import Faq from '@/components/landing/Faq';
import Hero from '@/components/landing/Hero';
import LandingEngine from '@/components/landing/LandingEngine';
import Learn from '@/components/landing/Learn';
import MarketNumbers from '@/components/landing/MarketNumbers';
import Platforms from '@/components/landing/Platforms';
import Results from '@/components/landing/Results';
import RiskTools from '@/components/landing/RiskTools';
import Sessions from '@/components/landing/Sessions';
import Toolkit from '@/components/landing/Toolkit';
import SiteFooter from '@/components/SiteFooter';
import SiteHeader from '@/components/SiteHeader';
import '@/styles/landing.css';
import '@/styles/landing-extra.css';

export default function HomePage() {
  return (
    <>
      <SiteHeader landing />
      <main id="main" className="lp">
        <Hero />
        <Sessions />
        <MarketNumbers />
        <CalendarRates />
        <Approach />
        <RiskTools />
        <Expectancy />
        <Results />
        <Learn />
        <Toolkit platforms={<Platforms />} />
        <Faq />
        <Contact />
      </main>
      <SiteFooter sea />
      <LandingEngine />
    </>
  );
}
