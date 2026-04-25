import Link from 'next/link';
import { BookOpen, ArrowRight } from 'lucide-react';

export default function TrainingHero() {
  return (
    <section className="relative pt-36 pb-24 grid-pattern overflow-hidden">
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-64 opacity-20"
        style={{ background: 'radial-gradient(ellipse, var(--cu-green) 0%, transparent 70%)', filter: 'blur(60px)' }}
      />
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <div
          className="section-label mx-auto mb-6"
          style={{ background: 'rgba(6,214,160,0.1)', borderColor: 'rgba(6,214,160,0.3)', color: 'var(--cu-green)' }}
        >
          <BookOpen size={12} />
          Training
        </div>
        <h1 className="section-title mb-6">
          Turn Your Entire Team into{' '}
          <span className="gradient-text-green">ClickUp Power Users</span>
        </h1>
        <p className="section-subtitle mx-auto text-center mb-10">
          From first-time users to advanced power users — our structured training programs ensure 
          every person on your team knows exactly how to get the most from ClickUp.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link href="/contact" className="btn-primary">
            Enroll Your Team <ArrowRight size={18} />
          </Link>
          <Link href="/pricing" className="btn-secondary">See Training Plans</Link>
        </div>
      </div>
    </section>
  );
}
