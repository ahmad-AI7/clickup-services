import Link from 'next/link';
import { Settings, ArrowRight } from 'lucide-react';

export default function ServicesHeroSection() {
  return (
    <section
      className="relative pt-36 pb-24 grid-pattern overflow-hidden"
    >
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-64 opacity-20"
        style={{ background: 'radial-gradient(ellipse, var(--cu-purple) 0%, transparent 70%)', filter: 'blur(60px)' }}
      />
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <div className="section-label mx-auto mb-6">
          <Settings size={12} />
          Our Services
        </div>
        <h1 className="section-title mb-6">
          All-In-One <span className="gradient-text">ClickUp Services</span>
        </h1>
        <p className="section-subtitle mx-auto text-center mb-10">
          Whether you're starting from scratch or scaling an existing workspace, we have a service designed 
          to move your team from chaos to clarity — fast.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link href="/contact" className="btn-primary">
            Book a Free Audit <ArrowRight size={18} />
          </Link>
          <Link href="/pricing" className="btn-secondary">
            View Pricing
          </Link>
        </div>
      </div>
    </section>
  );
}
