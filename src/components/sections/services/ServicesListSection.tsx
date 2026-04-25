import Link from 'next/link';
import {
  Settings, BarChart3, BookOpen, Plug, Workflow, Shield,
  ArrowRight, CheckCircle2
} from 'lucide-react';

const allServices = [
  {
    icon: Settings,
    title: 'ClickUp Implementation',
    description: 'Full workspace setup engineered around your team\'s exact processes — from Spaces to automations.',
    features: ['Workspace architecture', 'Custom fields & statuses', 'Automation rules', 'Permission management', 'Template libraries', 'View configuration'],
    href: '/implementation',
    color: 'var(--cu-purple)',
    gradient: 'var(--gradient-primary)',
    tag: 'Most Popular',
  },
  {
    icon: BarChart3,
    title: 'ClickUp Consulting',
    description: 'Strategic advisory from certified consultants who align your ClickUp setup with business goals and OKRs.',
    features: ['Process mapping', 'Workflow optimization', 'KPI dashboards', 'ROI measurement', 'Change management', 'Executive reporting'],
    href: '/consulting',
    color: 'var(--cu-cyan)',
    gradient: 'var(--gradient-secondary)',
    tag: null,
  },
  {
    icon: BookOpen,
    title: 'Team Training',
    description: 'Live workshops and on-demand content to turn your entire team into ClickUp power users.',
    features: ['Onboarding sessions', 'Role-based modules', 'Video library', 'Certification prep', 'Q&A support', 'Progress tracking'],
    href: '/training',
    color: 'var(--cu-green)',
    gradient: 'var(--gradient-green)',
    tag: null,
  },
  {
    icon: Plug,
    title: 'Integrations',
    description: 'Connect ClickUp to your entire tech stack — CRM, comms, dev tools, and everything in between.',
    features: ['Slack & Teams', 'HubSpot & Salesforce', 'GitHub & Jira', 'Google Workspace', 'Zapier & Make', 'Custom API builds'],
    href: '/integrations',
    color: 'var(--cu-orange)',
    gradient: 'var(--gradient-accent)',
    tag: null,
  },
  {
    icon: Workflow,
    title: 'Workflow Automation',
    description: 'Build and deploy intelligent automation sequences that keep your projects moving without manual effort.',
    features: ['Trigger-action rules', 'Sprint automation', 'Status transitions', 'Notification routing', 'Recurring tasks', 'Dependency chains'],
    href: '/services',
    color: 'var(--cu-pink)',
    gradient: 'var(--gradient-primary)',
    tag: null,
  },
  {
    icon: Shield,
    title: 'Ongoing Support',
    description: 'Continuous health checks, monthly optimizations, and dedicated support as your team scales.',
    features: ['Monthly audits', 'Performance reviews', 'Dedicated CSM', 'Priority tickets', 'Workspace updates', 'Growth planning'],
    href: '/services',
    color: 'var(--cu-purple)',
    gradient: 'var(--gradient-secondary)',
    tag: null,
  },
];

export default function ServicesListSection() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-8">
          {allServices.map(({ icon: Icon, title, description, features, href, color, gradient, tag }) => (
            <div
              key={title}
              className="glow-card p-8 flex flex-col relative"
            >
              {tag && (
                <div
                  className="absolute top-5 right-5 badge text-white text-xs"
                  style={{ background: gradient }}
                >
                  {tag}
                </div>
              )}
              <div className="flex items-start gap-5 mb-5">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${color}18`, border: `1px solid ${color}28` }}
                >
                  <Icon size={26} style={{ color }} />
                </div>
                <div>
                  <h3
                    className="text-xl font-bold text-white mb-2"
                    style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                  >
                    {title}
                  </h3>
                  <p className="text-sm text-white/55 leading-relaxed">{description}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 mb-6">
                {features.map((f) => (
                  <div key={f} className="flex items-center gap-2 text-sm text-white/60">
                    <CheckCircle2 size={13} style={{ color }} className="flex-shrink-0" />
                    {f}
                  </div>
                ))}
              </div>

              <Link
                href={href}
                className="mt-auto flex items-center gap-2 text-sm font-semibold group hover:gap-3 transition-all"
                style={{ color }}
              >
                Explore this service <ArrowRight size={15} />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
