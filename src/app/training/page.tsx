import type { Metadata } from 'next';
import TrainingHero from '@/components/sections/training/TrainingHero';
import TrainingPrograms from '@/components/sections/training/TrainingPrograms';
import HomeCTASection from '@/components/sections/home/HomeCTASection';

export const metadata: Metadata = {
  title: 'ClickUp Training — Workshops & On-Demand Learning for Your Team',
  description:
    'Live workshops, role-based training, and on-demand video libraries to turn every team member into a ClickUp power user.',
};

export default function TrainingPage() {
  return (
    <main>
      <TrainingHero />
      <TrainingPrograms />
      <HomeCTASection />
    </main>
  );
}
