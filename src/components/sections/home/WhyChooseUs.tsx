import { Trophy, Clock, HeartHandshake, Lightbulb, Users, Globe } from 'lucide-react';

const reasons = [
  { icon: Trophy,        title: 'Certified ClickUp Experts',    color: 'var(--cu-purple)', description: 'Every consultant on our team is ClickUp-certified with 3+ years of hands-on enterprise implementation experience.' },
  { icon: Clock,         title: 'Fast 48-Hour Go-Live',         color: 'var(--cu-cyan)',   description: 'Our streamlined onboarding process means your team can be live in a fully configured ClickUp workspace within 48 hours.' },
  { icon: HeartHandshake,title: 'Dedicated Account Support',    color: 'var(--cu-pink)',   description: 'You get a dedicated success manager who understands your workflows and is available for ongoing questions and optimization.' },
  { icon: Lightbulb,     title: 'Custom-First Approach',        color: 'var(--cu-orange)', description: "We never use one-size-fits-all templates. Every workspace is designed around your team's specific processes and goals." },
  { icon: Users,         title: 'Proven With 500+ Teams',       color: 'var(--cu-green)',  description: "From 5-person startups to 500-person enterprises, we've scaled ClickUp workspaces across every industry imaginable." },
  { icon: Globe,         title: 'Global Remote-Friendly',       color: 'var(--cu-purple)', description: 'We work with distributed teams worldwide, offering async-friendly consulting and training that fits every timezone.' },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24" style={{ background: 'var(--bg-2)' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="section-label mx-auto mb-5"><Trophy size={12} /> Why ClickUpPro</div>
          <h2 className="section-title mb-5">
            The Difference Between Good and <span className="gradient-text-green">Great</span>
          </h2>
          <p className="section-subtitle mx-auto text-center">
            There are lots of consultants. Here's why growing teams choose ClickUpPro to build their system of work.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map(({ icon: Icon, title, description, color }) => (
            <div key={title} className="glass-card p-7 flex gap-5">
              <div className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ background: `color-mix(in srgb, ${color} 12%, transparent)`, border: `1px solid color-mix(in srgb, ${color} 25%, transparent)` }}>
                <Icon size={22} style={{ color }} />
              </div>
              <div>
                <h3 className="text-base font-bold mb-2" style={{ color: 'var(--text-1)' }}>{title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-3)' }}>{description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
