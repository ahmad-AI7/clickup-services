import { Zap, Clock, TrendingUp, Shield, Users, Layers } from 'lucide-react';

const benefits = [
  { icon: Zap, title: 'Faster Onboarding', desc: 'Teams are up and running in ClickUp within 48 hours — not weeks.', color: 'var(--cu-purple)' },
  { icon: Clock, title: '10+ Hours Saved Weekly', desc: 'Automated workflows eliminate hours of manual follow-up every week.', color: 'var(--cu-cyan)' },
  { icon: TrendingUp, title: '3x Productivity Gain', desc: 'Our clients consistently report a tripling of team throughput within 90 days.', color: 'var(--cu-green)' },
  { icon: Shield, title: 'Built to Scale', desc: 'The architecture we build handles 5-person teams and 500-person teams equally well.', color: 'var(--cu-pink)' },
  { icon: Users, title: 'Team Buy-In Included', desc: 'We design workspaces that teams actually want to use — not ones forced on them.', color: 'var(--cu-orange)' },
  { icon: Layers, title: 'Full Documentation', desc: 'Every workspace comes with SOPs, video guides, and a living knowledge base.', color: 'var(--cu-purple)' },
];

export default function ImplementationBenefits() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="section-title mb-5">
            What You Get with Our{' '}
            <span className="gradient-text">Implementation Service</span>
          </h2>
          <p className="section-subtitle mx-auto text-center">
            Every implementation is a full-service engagement — not just a setup call.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map(({ icon: Icon, title, desc, color }) => (
            <div key={title} className="glass-card p-6 flex gap-4">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: `${color}15`, border: `1px solid ${color}25` }}
              >
                <Icon size={22} style={{ color }} />
              </div>
              <div>
                <h3 className="font-bold text-white mb-1.5">{title}</h3>
                <p className="text-sm text-white/50 leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
