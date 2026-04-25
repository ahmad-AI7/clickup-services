import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function ServicesCTASection() {
  return (
    <section className="py-24" style={{ background: 'var(--cu-dark-2)' }}>
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="section-title mb-6">
          Not sure which service is right for you?
        </h2>
        <p className="section-subtitle mx-auto text-center mb-10">
          Book a free 30-minute discovery call. We'll assess your team's current workflows and recommend the 
          exact service package that delivers the fastest results.
        </p>
        <Link href="/contact" className="btn-primary text-base px-8 py-4">
          Book Free Discovery Call <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  );
}
