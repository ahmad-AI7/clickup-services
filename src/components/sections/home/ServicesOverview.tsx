import Link from 'next/link';
import { Settings, Users, Plug, BookOpen, ArrowRight, BarChart3, Workflow, Shield } from 'lucide-react';

const services = [
  {
    icon: Settings,
    title: 'ClickUp Implementation',
    description:
      'Full end-to-end setup of your ClickUp workspace — Spaces, Folders, Lists, custom statuses, views, and automations tailored to your exact workflow.',
    features: ['Workspace architecture', 'Custom statuses & fields', 'Automation rules', 'Permission structure'],
    href: '/implementation',
    color: 'var(--cu-purple)',
    gradient: 'var(--gradient-primary)',
    tag: 'Most Popular',
  },
  {
    icon: BarChart3,
    title: 'ClickUp Consulting',
    description:
      'Strategic guidance from certified experts to align ClickUp with your business goals, processes, and team culture for maximum ROI.',
    features: ['Process mapping', 'Workflow optimization', 'KPI dashboards', 'ROI tracking'],
    href: '/consulting',
    color: 'var(--cu-cyan)',
    gradient: 'var(--gradient-secondary)',
    tag: null,
  },
  {
    icon: BookOpen,
    title: 'Team Training',
    description:
      'Interactive workshops and on-demand training to get your entire team fluent in ClickUp — from basics to advanced power-user techniques.',
    features: ['Live workshops', 'Role-based training', 'Video library', 'Ongoing support'],
    href: '/training',
    color: 'var(--cu-green)',
    gradient: 'var(--gradient-green)',
    tag: null,
  },
  {
    icon: Plug,
    title: 'Integrations & Automation',
    description:
      'Connect ClickUp to your existing tools — Slack, HubSpot, Zapier, Google Workspace, and 1000+ more — to create seamless cross-platform workflows.',
    features: ['Native integrations', 'Zapier & Make setups', 'API connections', 'Custom webhooks'],
    href: '/integrations',
    color: 'var(--cu-orange)',
    gradient: 'var(--gradient-accent)',
    tag: null,
  },
  {
    icon: Workflow,
    title: 'Workflow Automation',
    description:
      'Design and deploy intelligent ClickUp automations that eliminate repetitive tasks, auto-assign work, and keep your pipelines moving 24/7.',
    features: ['Trigger-action rules', 'Sprint automations', 'Status updates', 'Notification routing'],
    href: '/services',
    color: 'var(--cu-pink)',
    gradient: 'var(--gradient-primary)',
    tag: null,
  },
  {
    icon: Shield,
    title: 'Ongoing Support & Audit',
    description:
      'Continuous optimization and health checks for your ClickUp environment — ensuring your workspace scales cleanly as your team grows.',
    features: ['Monthly audits', 'Performance reviews', 'Team Q&A calls', 'Priority support'],
    href: '/services',
    color: 'var(--cu-purple)',
    gradient: 'var(--gradient-secondary)',
    tag: null,
  },
];

export default function ServicesOverview() {
  return (
    <section className="py-24 relative" id="services">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="section-label mx-auto mb-5">
            <Settings size={12} />
            What We Do
          </div>
          <h2 className="section-title mb-5">
            Everything You Need to{' '}
            <span className="gradient-text">Master ClickUp</span>
          </h2>
          <p className="section-subtitle mx-auto text-center">
            From first-time setup to enterprise-scale optimization, we offer every ClickUp service your team needs to hit peak performance.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map(({ icon: Icon, title, description, features, href, color, gradient, tag }) => (
            <div
              key={title}
              className="glow-card p-7 flex flex-col group relative"
            >
              {tag && (
                <div
                  className="absolute top-4 right-4 badge text-white text-xs"
                  style={{ background: gradient }}
                >
                  {tag}
                </div>
              )}

              {/* Icon */}
              <div
                className="icon-box mb-5"
                style={{ background: `${color}20`, border: `1px solid ${color}30` }}
              >
                <Icon size={24} style={{ color }} />
              </div>

              <h3
                className="text-xl font-bold text-white mb-3"
                style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
              >
                {title}
              </h3>
              <p className="text-sm text-white/55 leading-relaxed mb-5 flex-1">{description}</p>

              {/* Features list */}
              <ul className="space-y-2 mb-6">
                {features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-white/60">
                    <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: color }} />
                    {f}
                  </li>
                ))}
              </ul>

              <Link
                href={href}
                className="flex items-center gap-2 text-sm font-semibold group-hover:gap-3 transition-all"
                style={{ color }}
              >
                Learn more <ArrowRight size={15} />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
