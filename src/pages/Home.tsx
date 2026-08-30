import { Hero } from '../components/Hero';
import { FullWidthShowcase } from '../components/FullWidthShowcase';
import { HowItWorks } from '../components/HowItWorks';
import { FiltrationScience } from '../components/FiltrationScience';
import { ProductShowcase } from '../components/ProductShowcase';
import { HealthMetrics } from '../components/HealthMetrics';
import { BentoStats } from '../components/BentoStats';
import { Capabilities } from '../components/Capabilities';
import { RecommendedUse } from '../components/RecommendedUse';
import { Reviews } from '../components/Reviews';

export function Home() {
  return (
    <>
      <Hero />
      <FullWidthShowcase />
      <HowItWorks />
      <FiltrationScience />
      <ProductShowcase />
      <HealthMetrics />
      <BentoStats />
      <Capabilities />
      <RecommendedUse />
      <Reviews />
    </>
  );
}
