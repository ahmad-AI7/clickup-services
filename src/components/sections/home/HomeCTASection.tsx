import Link from 'next/link';
import { ArrowRight, Calendar } from 'lucide-react';

export default function HomeCTASection() {
  return (
    <section className="py-24">
      <div className="max-w-5xl mx-auto px-6">
        <div className="relative rounded-3xl overflow-hidden p-12 md:p-16 text-center"
          style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>

          {/* Glows */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-48 opacity-30"
            style={{ background: 'radial-gradient(ellipse, var(--cu-purple) 0%, transparent 70%)', filter: 'blur(40px)' }} />
          <div className="absolute bottom-0 right-0 w-72 h-36 opacity-20"
            style={{ background: 'radial-gradient(ellipse, var(--cu-pink) 0%, transparent 70%)', filter: 'blur(40px)' }} />

          <div className="relative z-10">
            <div className="section-label mx-auto mb-6">
              <Calendar size={12} /> Free 30-Minute Call
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold mb-6"
              style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', color: 'var(--text-1)' }}>
              Your team deserves a{' '}
              <span className="gradient-text">workspace</span>{' '}
              that actually works
            </h2>
            <p className="text-lg max-w-2xl mx-auto mb-10" style={{ color: 'var(--text-2)' }}>
              Book a free strategy call with our ClickUp experts. We'll audit your current setup,
              identify bottlenecks, and build a custom roadmap — all in one session.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/contact" className="btn-primary text-base px-8 py-4">
                Book Free Strategy Call <ArrowRight size={18} />
              </Link>
              <Link href="/services" className="btn-secondary text-base px-8 py-4">
                Explore Services
              </Link>
            </div>
            <p className="mt-8 text-sm" style={{ color: 'var(--text-4)' }}>
              No credit card required · 30-minute session · Results guaranteed
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
