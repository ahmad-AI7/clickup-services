import type { Metadata } from 'next';
import ServicesHeroSection from '@/components/sections/services/ServicesHeroSection';
import ServicesListSection from '@/components/sections/services/ServicesListSection';
import ServicesCTASection from '@/components/sections/services/ServicesCTASection';

export const metadata: Metadata = {
  title: 'Services — ClickUp Implementation, Consulting, Training & Integrations',
  description:
    'Explore our full suite of ClickUp services: workspace implementation, strategic consulting, team training, and third-party integrations.',
};

export default function ServicesPage() {
  return (
    <main>
      <ServicesHeroSection />
      <ServicesListSection />
      <ServicesCTASection />
    </main>
  );
}
