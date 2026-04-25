import { Monitor, Users, Video, Award } from 'lucide-react';

const programs = [
  {
    icon: Monitor,
    title: 'Foundations Workshop',
    duration: '2 hours',
    audience: 'All team members',
    description: 'A live, interactive session covering ClickUp essentials — navigation, tasks, statuses, comments, and notifications. Perfect for first-time users.',
    topics: ['ClickUp UI overview', 'Creating & managing tasks', 'Comments & @mentions', 'Notifications & My Work', 'Basic views (List, Board, Calendar)'],
    color: 'var(--cu-green)',
  },
  {
    icon: Users,
    title: 'Role-Based Training',
    duration: '3 hours per role',
    audience: 'Team leads, Managers, ICs',
    description: 'Targeted sessions for each function — managers learn reporting and goal tracking; contributors learn task management and time tracking.',
    topics: ['Custom dashboards', 'Time tracking & estimates', 'Sprint planning views', 'Workload management', 'Reporting & Pulses'],
    color: 'var(--cu-purple)',
  },
  {
    icon: Video,
    title: 'Async Video Library',
    duration: 'On-demand',
    audience: 'Full team',
    description: 'A curated, searchable library of short training videos your team can watch anytime — perfect for new hires and ongoing reference.',
    topics: ['Onboarding modules', 'Feature deep-dives', 'Tips & shortcuts', 'Automation walkthroughs', 'Integration guides'],
    color: 'var(--cu-cyan)',
  },
  {
    icon: Award,
    title: 'ClickUp Certification Prep',
    duration: '4 hours',
    audience: 'Power users & admins',
    description: 'Prepare your key team members for ClickUp\'s official certification — giving them the credential and confidence to be internal champions.',
    topics: ['Advanced automations', 'Custom field logic', 'API & integrations', 'Permission mastery', 'Exam preparation'],
    color: 'var(--cu-orange)',
  },
];

export default function TrainingPrograms() {
  return (
    <section className="py-24" style={{ background: 'var(--cu-dark-2)' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="section-title mb-5">
            Training Programs for{' '}
            <span className="gradient-text-green">Every Role</span>
          </h2>
          <p className="section-subtitle mx-auto text-center">
            We don't do generic training. Every session is tailored to how your team actually uses ClickUp.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {programs.map(({ icon: Icon, title, duration, audience, description, topics, color }) => (
            <div key={title} className="glow-card p-8">
              <div className="flex items-center gap-4 mb-5">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${color}15`, border: `1px solid ${color}25` }}
                >
                  <Icon size={22} style={{ color }} />
                </div>
                <div>
                  <h3 className="font-bold text-white text-lg">{title}</h3>
                  <div className="flex gap-3 mt-1">
                    <span className="text-xs text-white/40">{duration}</span>
                    <span className="text-xs text-white/20">·</span>
                    <span className="text-xs text-white/40">{audience}</span>
                  </div>
                </div>
              </div>
              <p className="text-sm text-white/55 leading-relaxed mb-5">{description}</p>
              <ul className="space-y-1.5">
                {topics.map((t) => (
                  <li key={t} className="flex items-center gap-2 text-sm text-white/60">
                    <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: color }} />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
