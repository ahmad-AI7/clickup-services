import type { Metadata } from 'next';
import ConsultingHero from '@/components/sections/consulting/ConsultingHero';
import ConsultingOfferings from '@/components/sections/consulting/ConsultingOfferings';
import ConsultingResults from '@/components/sections/consulting/ConsultingResults';
import HomeCTASection from '@/components/sections/home/HomeCTASection';

export const metadata: Metadata = {
  title: 'ClickUp Consulting — Strategic Guidance to Maximize Your ClickUp ROI',
  description:
    'Certified ClickUp consultants who map your processes, optimize workflows, and build dashboards that give leadership full visibility.',
};

export default function ConsultingPage() {
  return (
    <main>
      <ConsultingHero />
      <ConsultingOfferings />
      <ConsultingResults />
      <HomeCTASection />
    </main>
  );
}
