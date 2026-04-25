'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  { q: "What's included in the discovery call?", a: "Our discovery call is a 60-minute deep dive into your team's workflows, current tools, pain points, and goals. We use this to scope your project and recommend the right package before any commitment." },
  { q: 'How long does a typical implementation take?', a: 'Most Starter and Growth implementations go live within 48–72 hours. Scale projects typically take 1–2 weeks depending on complexity. We move fast because we do this every day.' },
  { q: 'Do you offer a money-back guarantee?', a: "If you're not satisfied with your delivered workspace within 14 days, we'll refund you in full — no questions asked. We're that confident in our quality." },
  { q: 'What if I only need training, not setup?', a: "Absolutely. Our Training sessions are available standalone starting at $497 per session. Just contact us and we'll build a training-only scope for your team." },
  { q: 'Can I upgrade my package later?', a: "Yes. Many clients start with Starter and upgrade to Growth as their team scales. Your workspace structure is always built with growth in mind, so upgrades are seamless." },
  { q: 'Do you support ClickUp on mobile?', a: 'Absolutely. All our configurations and training cover desktop and mobile workflows. We ensure your team can manage ClickUp effectively across all devices.' },
];

export default function PricingFAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="py-24" style={{ background: 'var(--bg-2)' }}>
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="section-title mb-5">Frequently Asked <span className="gradient-text">Questions</span></h2>
        </div>
        <div className="space-y-3">
          {faqs.map(({ q, a }, i) => (
            <div key={i} className="rounded-2xl overflow-hidden transition-all"
              style={{ background: 'var(--bg-card)', border: open === i ? '1px solid var(--cu-purple)' : '1px solid var(--border)' }}>
              <button onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between p-6 text-left">
                <span className="font-semibold text-sm" style={{ color: 'var(--text-1)' }}>{q}</span>
                <ChevronDown size={18} className="flex-shrink-0 transition-transform duration-200"
                  style={{ color: 'var(--text-3)', transform: open === i ? 'rotate(180deg)' : 'none' }} />
              </button>
              {open === i && (
                <div className="px-6 pb-6">
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-2)' }}>{a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
