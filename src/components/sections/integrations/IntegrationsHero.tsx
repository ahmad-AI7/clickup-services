import Link from 'next/link';
import { Plug, ArrowRight } from 'lucide-react';

export default function IntegrationsHero() {
  return (
    <section className="relative pt-36 pb-24 grid-pattern overflow-hidden">
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-64 opacity-20"
        style={{ background: 'radial-gradient(ellipse, var(--cu-orange) 0%, transparent 70%)', filter: 'blur(60px)' }}
      />
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <div
          className="section-label mx-auto mb-6"
          style={{ background: 'rgba(255,140,66,0.1)', borderColor: 'rgba(255,140,66,0.3)', color: 'var(--cu-orange)' }}
        >
          <Plug size={12} />
          Integrations
        </div>
        <h1 className="section-title mb-6">
          Connect ClickUp to Your{' '}
          <span className="gradient-text-orange">Entire Tech Stack</span>
        </h1>
        <p className="section-subtitle mx-auto text-center mb-10">
          We connect ClickUp with 1000+ tools — your CRM, comms platform, dev environment, 
          and more — so everything flows through one unified workspace.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link href="/contact" className="btn-primary">
            Plan My Integrations <ArrowRight size={18} />
          </Link>
          <Link href="/services" className="btn-secondary">All Services</Link>
        </div>
      </div>
    </section>
  );
}
