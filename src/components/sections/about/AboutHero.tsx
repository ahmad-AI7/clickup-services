import { Users, Heart, Target } from 'lucide-react';

export default function AboutHero() {
  return (
    <section className="relative pt-36 pb-24 grid-pattern overflow-hidden">
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-64 opacity-20"
        style={{ background: 'radial-gradient(ellipse, var(--cu-purple) 0%, transparent 70%)', filter: 'blur(60px)' }}
      />
      <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
        <div className="section-label mx-auto mb-6">
          <Users size={12} />
          Our Story
        </div>
        <h1 className="section-title mb-6">
          We're Obsessed with{' '}
          <span className="gradient-text">Making Teams Work Better</span>
        </h1>
        <p className="section-subtitle mx-auto text-center mb-16 max-w-2xl">
          ClickUpPro was founded by a team of project managers, engineers, and operations specialists who 
          spent years struggling with fragmented tools — until ClickUp changed everything. Now we help others get there faster.
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: Heart, title: 'Our Mission', text: 'Eliminate workplace chaos by giving every team a ClickUp workspace that actually reflects how they work.', color: 'var(--cu-pink)' },
            { icon: Target, title: 'Our Approach', text: 'Custom-first. We never use generic templates — every workspace is engineered around your specific processes.', color: 'var(--cu-purple)' },
            { icon: Users, title: 'Our Team', text: '12 certified ClickUp specialists across implementation, consulting, training, and integrations — all ex-operators.', color: 'var(--cu-cyan)' },
          ].map(({ icon: Icon, title, text, color }) => (
            <div key={title} className="glass-card p-8 text-left">
              <div
                className="icon-box mb-4"
                style={{ background: `${color}15`, border: `1px solid ${color}25` }}
              >
                <Icon size={22} style={{ color }} />
              </div>
              <h3 className="font-bold text-white text-lg mb-3">{title}</h3>
              <p className="text-sm text-white/55 leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
