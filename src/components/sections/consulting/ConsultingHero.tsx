import Link from 'next/link';
import { BarChart3, ArrowRight } from 'lucide-react';

export default function ConsultingHero() {
  return (
    <section className="relative pt-36 pb-24 grid-pattern overflow-hidden">
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-64 opacity-20"
        style={{ background: 'radial-gradient(ellipse, var(--cu-cyan) 0%, transparent 70%)', filter: 'blur(60px)' }}
      />
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <div
          className="section-label mx-auto mb-6"
          style={{ background: 'rgba(0,212,255,0.1)', borderColor: 'rgba(0,212,255,0.3)', color: 'var(--cu-cyan)' }}
        >
          <BarChart3 size={12} />
          Consulting
        </div>
        <h1 className="section-title mb-6">
          ClickUp Strategy That{' '}
          <span className="gradient-text-cyan">Drives Real Results</span>
        </h1>
        <p className="section-subtitle mx-auto text-center mb-10">
          Our certified ClickUp consultants work alongside your leadership to map processes, 
          redesign workflows, and build a workspace strategy aligned to your business goals.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link href="/contact" className="btn-primary">
            Book a Consulting Session <ArrowRight size={18} />
          </Link>
          <Link href="/services" className="btn-secondary">View All Services</Link>
        </div>
      </div>
    </section>
  );
}
