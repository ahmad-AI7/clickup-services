import type { Metadata } from 'next';
import ImplementationHero from '@/components/sections/implementation/ImplementationHero';
import ImplementationProcess from '@/components/sections/implementation/ImplementationProcess';
import ImplementationBenefits from '@/components/sections/implementation/ImplementationBenefits';
import HomeCTASection from '@/components/sections/home/HomeCTASection';

export const metadata: Metadata = {
  title: 'ClickUp Implementation — Full Workspace Setup in 48 Hours',
  description:
    'Expert ClickUp workspace implementation: architecture, custom fields, automations, and team onboarding — go live in 48 hours.',
};

export default function ImplementationPage() {
  return (
    <main>
      <ImplementationHero />
      <ImplementationProcess />
      <ImplementationBenefits />
      <HomeCTASection />
    </main>
  );
}
