import type { Metadata } from 'next';
import PricingHero from '@/components/sections/pricing/PricingHero';
import PricingPlansSection from '@/components/sections/pricing/PricingPlansSection';
import PricingFAQ from '@/components/sections/pricing/PricingFAQ';
import HomeCTASection from '@/components/sections/home/HomeCTASection';

export const metadata: Metadata = {
  title: 'Pricing — Transparent ClickUp Service Packages',
  description:
    'Fixed-price ClickUp packages with clear deliverables. Starter from $997, Growth from $2,497, Scale from $4,997. No hourly surprises.',
};

export default function PricingPage() {
  return (
    <main>
      <PricingHero />
      <PricingPlansSection />
      <PricingFAQ />
      <HomeCTASection />
    </main>
  );
}
