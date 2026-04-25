import Link from 'next/link';
import { DollarSign, ArrowRight } from 'lucide-react';

export default function PricingHero() {
  return (
    <section className="relative pt-36 pb-20 grid-pattern overflow-hidden">
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-64 opacity-20"
        style={{ background: 'radial-gradient(ellipse, var(--cu-purple) 0%, transparent 70%)', filter: 'blur(60px)' }}
      />
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <div className="section-label mx-auto mb-6">
          <DollarSign size={12} />
          Transparent Pricing
        </div>
        <h1 className="section-title mb-6">
          Simple, <span className="gradient-text">Outcome-Based</span> Pricing
        </h1>
        <p className="section-subtitle mx-auto text-center mb-10">
          No hourly billing surprises. No scope creep. Fixed-price packages with clear deliverables 
          so you always know exactly what you're getting — and what it costs.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link href="#pricing" className="btn-primary">
            See Packages <ArrowRight size={18} />
          </Link>
          <Link href="/contact" className="btn-secondary">
            Get Custom Quote
          </Link>
        </div>
      </div>
    </section>
  );
}
