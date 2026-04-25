'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Check, Zap } from 'lucide-react';

const plans = [
  {
    name: 'Starter', monthlyPrice: 997, annualPrice: 797,
    description: 'Perfect for small teams wanting a clean, structured ClickUp foundation.',
    color: 'var(--cu-cyan)', popular: false,
    features: ['Workspace audit & discovery call','Up to 2 Spaces configured','Custom statuses & fields','Basic automation rules (up to 10)','2-hour team training session','14 days post-launch support'],
  },
  {
    name: 'Growth',  monthlyPrice: 2497, annualPrice: 1997,
    description: 'For growing teams that need a complete, scalable ClickUp system.',
    color: 'var(--cu-purple)', popular: true,
    features: ['Everything in Starter','Up to 6 Spaces configured','KPI dashboard setup','Advanced automations (unlimited)','Slack + 2 tool integrations','Role-based training (3 sessions)','30 days priority support','SOPs & documentation'],
  },
  {
    name: 'Scale',   monthlyPrice: 4997, annualPrice: 3997,
    description: 'Enterprise-grade implementation for large, complex organizations.',
    color: 'var(--cu-pink)', popular: false,
    features: ['Everything in Growth','Unlimited Spaces & structure','Full tech stack integrations','Custom API connections','Unlimited training sessions','Dedicated account manager','90 days ongoing support','Quarterly strategy reviews'],
  },
];

export default function PricingPlansSection() {
  const [annual, setAnnual] = useState(false);

  return (
    <section className="py-24" id="pricing">
      <div className="max-w-7xl mx-auto px-6">

        {/* Toggle */}
        <div className="flex items-center justify-center gap-4 mb-16">
          <span className="text-sm font-medium" style={{ color: annual ? 'var(--text-3)' : 'var(--text-1)' }}>Monthly</span>
          <button onClick={() => setAnnual(!annual)}
            className="relative w-14 h-7 rounded-full transition-all"
            style={{ background: annual ? 'var(--gradient-primary)' : 'var(--border)' }}>
            <span className="absolute top-1 w-5 h-5 rounded-full bg-white transition-all duration-300"
              style={{ left: annual ? '30px' : '4px' }} />
          </button>
          <span className="text-sm font-medium flex items-center gap-2" style={{ color: annual ? 'var(--text-1)' : 'var(--text-3)' }}>
            Annual{' '}
            <span className="badge" style={{ background: 'rgba(6,214,160,0.15)', color: 'var(--cu-green)' }}>Save 20%</span>
          </span>
        </div>

        {/* Plans */}
        <div className="grid md:grid-cols-3 gap-6 items-stretch">
          {plans.map(({ name, monthlyPrice, annualPrice, description, color, popular, features }) => {
            const price = annual ? annualPrice : monthlyPrice;
            return (
              <div key={name} className="rounded-2xl p-8 flex flex-col relative"
                style={{
                  background: 'var(--bg-card)',
                  border: popular ? `2px solid var(--cu-purple)` : '1px solid var(--border)',
                  boxShadow: popular ? '0 0 60px rgba(123,104,238,0.2)' : 'none',
                }}>
                {popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-5 py-1.5 rounded-full text-xs font-bold text-white flex items-center gap-1.5"
                    style={{ background: 'var(--gradient-primary)' }}>
                    <Zap size={11} fill="white" /> Most Popular
                  </div>
                )}
                <div className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color }}>{name}</div>
                <div className="flex items-end gap-1 mb-2">
                  <span className="text-4xl font-extrabold" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', color: 'var(--text-1)' }}>
                    ${price.toLocaleString()}
                  </span>
                  <span className="text-sm mb-1" style={{ color: 'var(--text-3)' }}>/project</span>
                </div>
                <p className="text-sm mb-8" style={{ color: 'var(--text-3)' }}>{description}</p>

                <ul className="space-y-3 flex-1 mb-8">
                  {features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm" style={{ color: 'var(--text-2)' }}>
                      <Check size={15} style={{ color }} className="flex-shrink-0 mt-0.5" /> {f}
                    </li>
                  ))}
                </ul>
                <Link href="/contact" className={popular ? 'btn-primary text-center justify-center' : 'btn-secondary text-center justify-center'}>
                  Get Started with {name}
                </Link>
              </div>
            );
          })}
        </div>

        {/* Enterprise */}
        <div className="mt-10 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6"
          style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
          <div>
            <h3 className="font-bold text-lg mb-1" style={{ color: 'var(--text-1)' }}>Need a custom enterprise quote?</h3>
            <p className="text-sm" style={{ color: 'var(--text-3)' }}>We work with organizations of all sizes. Let's build a custom scope tailored to your team.</p>
          </div>
          <Link href="/contact" className="btn-outline-purple flex-shrink-0">Talk to Sales</Link>
        </div>
      </div>
    </section>
  );
}
