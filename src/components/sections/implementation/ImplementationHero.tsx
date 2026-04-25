import Link from 'next/link';
import { Settings, ArrowRight } from 'lucide-react';

export default function ImplementationHero() {
  return (
    <section className="relative pt-36 pb-24 grid-pattern overflow-hidden">
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-64 opacity-20"
        style={{ background: 'radial-gradient(ellipse, var(--cu-purple) 0%, transparent 70%)', filter: 'blur(60px)' }}
      />
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <div className="section-label mx-auto mb-6">
          <Settings size={12} />
          Implementation
        </div>
        <h1 className="section-title mb-6">
          Go Live with a{' '}
          <span className="gradient-text">Perfect ClickUp Workspace</span>
          {' '}in 48 Hours
        </h1>
        <p className="section-subtitle mx-auto text-center mb-10">
          We architect your entire ClickUp environment from the ground up — structured around your 
          team's real workflows, not generic templates. No guesswork, no wasted time.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link href="/contact" className="btn-primary">
            Start Your Implementation <ArrowRight size={18} />
          </Link>
          <Link href="/pricing" className="btn-secondary">See Packages</Link>
        </div>
      </div>
    </section>
  );
}
