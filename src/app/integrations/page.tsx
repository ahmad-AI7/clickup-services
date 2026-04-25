import type { Metadata } from 'next';
import IntegrationsHero from '@/components/sections/integrations/IntegrationsHero';
import IntegrationsList from '@/components/sections/integrations/IntegrationsList';
import HomeCTASection from '@/components/sections/home/HomeCTASection';

export const metadata: Metadata = {
  title: 'ClickUp Integrations — Connect Your Entire Tech Stack to ClickUp',
  description:
    'We connect ClickUp to Slack, HubSpot, GitHub, Zapier, and 1000+ more tools — creating seamless cross-platform workflows for your team.',
};

export default function IntegrationsPage() {
  return (
    <main>
      <IntegrationsHero />
      <IntegrationsList />
      <HomeCTASection />
    </main>
  );
}
