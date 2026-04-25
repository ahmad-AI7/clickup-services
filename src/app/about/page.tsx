import type { Metadata } from 'next';
import AboutHero from '@/components/sections/about/AboutHero';
import AboutTeam from '@/components/sections/about/AboutTeam';
import HomeCTASection from '@/components/sections/home/HomeCTASection';

export const metadata: Metadata = {
  title: 'About ClickUpPro — The Certified ClickUp Partner Agency',
  description:
    'Meet the ClickUpPro team — 12 certified ClickUp specialists who have helped 500+ teams transform their workflows.',
};

export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <AboutTeam />
      <HomeCTASection />
    </main>
  );
}
