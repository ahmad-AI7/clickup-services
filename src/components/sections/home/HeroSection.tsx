'use client';

import Link from 'next/link';
import { ArrowRight, Play, Star, CheckCircle2 } from 'lucide-react';

const badges = ['ClickUp Certified Partner', '500+ Projects Delivered', '98% Client Satisfaction'];

export default function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex items-center grid-pattern overflow-hidden"
      style={{ paddingTop: '120px', paddingBottom: '80px' }}
    >
      {/* Background Blobs */}
      <div className="absolute top-20 right-[-100px] w-[500px] h-[500px] opacity-20 animate-blob"
        style={{ background: 'radial-gradient(circle, var(--cu-purple) 0%, transparent 70%)', filter: 'blur(80px)' }} />
      <div className="absolute bottom-20 left-[-100px] w-[400px] h-[400px] opacity-15 animate-blob"
        style={{ background: 'radial-gradient(circle, var(--cu-pink) 0%, transparent 70%)', filter: 'blur(80px)', animationDelay: '3s' }} />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left */}
          <div className="animate-slide-up">
            <div className="section-label mb-6">
              <Star size={12} fill="currentColor" /> Certified ClickUp Partner Agency
            </div>
            <h1 className="section-title mb-6" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>
              Supercharge Your Team with{' '}
              <span className="gradient-text">ClickUp</span>{' '}
              <span className="gradient-text-cyan">Expertise</span>
            </h1>
            <p className="text-lg leading-relaxed mb-8 max-w-xl" style={{ color: 'var(--text-2)' }}>
              We design, implement, and optimize ClickUp workspaces that eliminate chaos,
              automate workflows, and give your team the clarity to do their best work — faster.
            </p>
            <div className="flex flex-wrap gap-4 mb-10">
              <Link href="/contact" className="btn-primary">
                Get a Free Workspace Audit <ArrowRight size={18} />
              </Link>
              <Link href="/services" className="btn-secondary">
                <Play size={16} style={{ color: 'var(--cu-purple)' }} /> See How It Works
              </Link>
            </div>
            <div className="flex flex-wrap gap-3">
              {badges.map((badge) => (
                <div key={badge} className="flex items-center gap-2 text-sm" style={{ color: 'var(--text-2)' }}>
                  <CheckCircle2 size={15} style={{ color: 'var(--cu-green)' }} className="flex-shrink-0" />
                  {badge}
                </div>
              ))}
            </div>
          </div>

          {/* Right — Dashboard Mockup */}
          <div className="relative animate-float hidden lg:block">
            <div className="rounded-2xl p-6 shadow-2xl"
              style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>

              {/* Window chrome */}
              <div className="flex items-center gap-2 mb-6">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
                <div className="flex-1 h-6 rounded-md ml-3" style={{ background: 'var(--bg-hover)' }} />
              </div>

              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <div className="text-sm font-semibold mb-1" style={{ color: 'var(--text-1)' }}>Q2 Product Launch</div>
                  <div className="text-xs" style={{ color: 'var(--text-3)' }}>12 tasks · 4 members</div>
                </div>
                <div className="flex -space-x-2">
                  {['#7B68EE', '#FF2DDB', '#00D4FF', '#06D6A0'].map((color, i) => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-bold text-white"
                      style={{ background: color, borderColor: 'var(--bg-card)', zIndex: 4 - i }}>
                      {['A', 'M', 'S', 'K'][i]}
                    </div>
                  ))}
                </div>
              </div>

              {/* Progress */}
              <div className="space-y-4 mb-6">
                {[
                  { label: 'Design System',  pct: 85, color: 'var(--cu-purple)' },
                  { label: 'Backend API',    pct: 62, color: 'var(--cu-cyan)' },
                  { label: 'QA Testing',     pct: 40, color: 'var(--cu-green)' },
                  { label: 'Launch Prep',    pct: 20, color: 'var(--cu-pink)' },
                ].map(({ label, pct, color }) => (
                  <div key={label}>
                    <div className="flex justify-between text-xs mb-1.5">
                      <span style={{ color: 'var(--text-2)' }}>{label}</span>
                      <span style={{ color: 'var(--text-3)' }}>{pct}%</span>
                    </div>
                    <div className="h-1.5 rounded-full" style={{ background: 'var(--bg-hover)' }}>
                      <div className="h-full rounded-full" style={{ width: `${pct}%`, background: color }} />
                    </div>
                  </div>
                ))}
              </div>

              {/* Tasks */}
              <div className="space-y-2">
                {[
                  { text: 'Update brand guidelines',   done: true,  color: 'var(--cu-purple)' },
                  { text: 'Review API endpoints',      done: true,  color: 'var(--cu-cyan)' },
                  { text: 'Stakeholder presentation',  done: false, color: 'var(--cu-pink)' },
                ].map(({ text, done, color }) => (
                  <div key={text} className="flex items-center gap-3 p-3 rounded-xl" style={{ background: 'var(--bg-hover)' }}>
                    <div className="w-4 h-4 rounded flex items-center justify-center flex-shrink-0"
                      style={{ background: done ? color : 'transparent', border: `2px solid ${color}` }}>
                      {done && <svg width="8" height="6" viewBox="0 0 8 6" fill="none">
                        <path d="M1 3L3 5L7 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>}
                    </div>
                    <span className="text-xs" style={{ color: done ? 'var(--text-4)' : 'var(--text-2)', textDecoration: done ? 'line-through' : 'none' }}>
                      {text}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating stats */}
            <div className="absolute -top-8 -left-12 p-4 rounded-2xl shadow-xl"
              style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
              <div className="text-2xl font-bold gradient-text">98%</div>
              <div className="text-xs mt-0.5" style={{ color: 'var(--text-3)' }}>Client Satisfaction</div>
            </div>
            <div className="absolute -bottom-8 -right-8 p-4 rounded-2xl shadow-xl"
              style={{ background: 'var(--bg-elevated)', border: '1px solid rgba(6,214,160,0.3)' }}>
              <div className="text-2xl font-bold gradient-text-green">3x</div>
              <div className="text-xs mt-0.5" style={{ color: 'var(--text-3)' }}>Avg Productivity Boost</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
