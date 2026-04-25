import { Map, Target, TrendingUp, MessageSquare } from 'lucide-react';

const offerings = [
  {
    icon: Map,
    title: 'Process Mapping',
    description: 'We interview your team leads, map every business process, and document the workflows ClickUp needs to support — giving us a precise blueprint before we touch the tool.',
    color: 'var(--cu-cyan)',
  },
  {
    icon: Target,
    title: 'OKR & KPI Dashboard Setup',
    description: 'We build ClickUp dashboards that surface the metrics your leadership team needs — sprint velocity, project burn rate, team capacity, and real-time goal tracking.',
    color: 'var(--cu-purple)',
  },
  {
    icon: TrendingUp,
    title: 'Workflow Optimization',
    description: 'We identify and eliminate bottlenecks in your current processes, then redesign them as efficient ClickUp workflows with clear ownership and automation.',
    color: 'var(--cu-green)',
  },
  {
    icon: MessageSquare,
    title: 'Ongoing Advisory',
    description: 'Monthly strategy calls with your dedicated consultant to review metrics, address growing pains, and plan the next phase of your ClickUp evolution.',
    color: 'var(--cu-pink)',
  },
];

export default function ConsultingOfferings() {
  return (
    <section className="py-24" style={{ background: 'var(--cu-dark-2)' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="section-title mb-5">
            What Our Consulting{' '}
            <span className="gradient-text-cyan">Covers</span>
          </h2>
          <p className="section-subtitle mx-auto text-center">
            Every engagement is tailored — we're not running a playbook, we're solving your specific challenges.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {offerings.map(({ icon: Icon, title, description, color }) => (
            <div key={title} className="glow-card p-8">
              <div
                className="icon-box mb-5"
                style={{ background: `${color}15`, border: `1px solid ${color}25` }}
              >
                <Icon size={24} style={{ color }} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                {title}
              </h3>
              <p className="text-white/55 text-sm leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
