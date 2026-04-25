import type { Metadata } from 'next';
import HeroSection from '@/components/sections/home/HeroSection';
import StatsSection from '@/components/sections/home/StatsSection';
import ServicesOverview from '@/components/sections/home/ServicesOverview';
import WhyChooseUs from '@/components/sections/home/WhyChooseUs';
import TestimonialsSection from '@/components/sections/home/TestimonialsSection';
import HomeCTASection from '@/components/sections/home/HomeCTASection';

export const metadata: Metadata = {
  title: 'ClickUpPro — Certified ClickUp Implementation & Consulting Partner',
  description:
    'Transform how your team works with expert ClickUp implementation, consulting, training, and integrations. 500+ workspaces delivered. Get a free audit today.',
};

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <StatsSection />
      <ServicesOverview />
      <WhyChooseUs />
      <TestimonialsSection />
      <HomeCTASection />
    </main>
  );
}
