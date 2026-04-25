import { CheckCircle2 } from 'lucide-react';

const steps = [
  {
    step: '01',
    title: 'Discovery & Audit',
    description:
      'We start with a deep-dive into your team\'s current workflows, pain points, and goals. We map every process before touching ClickUp.',
    details: ['Team interviews', 'Workflow mapping', 'Tool audit', 'Goal alignment'],
    color: 'var(--cu-purple)',
  },
  {
    step: '02',
    title: 'Architecture Design',
    description:
      'Our specialists design your full ClickUp hierarchy — Workspaces, Spaces, Folders, Lists — built for scale and intuitive navigation.',
    details: ['Space structure', 'Naming conventions', 'Permission model', 'View strategy'],
    color: 'var(--cu-cyan)',
  },
  {
    step: '03',
    title: 'Build & Configure',
    description:
      'We build every element: custom fields, statuses, templates, dashboards, and automation rules — all in your live workspace.',
    details: ['Custom statuses', 'Field creation', 'Dashboard setup', 'Automation rules'],
    color: 'var(--cu-green)',
  },
  {
    step: '04',
    title: 'Training & Handoff',
    description:
      'We run a live walkthrough with your team, answer every question, and hand over documentation so you own your workspace confidently.',
    details: ['Live team walkthrough', 'SOPs & docs', 'Video recordings', '30-day Q&A support'],
    color: 'var(--cu-pink)',
  },
];

export default function ImplementationProcess() {
  return (
    <section className="py-24" style={{ background: 'var(--cu-dark-2)' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="section-label mx-auto mb-5">Our Process</div>
          <h2 className="section-title mb-5">
            From Chaos to Clarity in{' '}
            <span className="gradient-text">4 Steps</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {steps.map(({ step, title, description, details, color }) => (
            <div
              key={step}
              className="glow-card p-8"
            >
              <div className="flex items-start gap-5">
                <div
                  className="text-4xl font-black opacity-20 leading-none"
                  style={{ color, fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                >
                  {step}
                </div>
                <div>
                  <h3
                    className="text-xl font-bold text-white mb-3"
                    style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                  >
                    {title}
                  </h3>
                  <p className="text-sm text-white/55 leading-relaxed mb-5">{description}</p>
                  <div className="grid grid-cols-2 gap-2">
                    {details.map((d) => (
                      <div key={d} className="flex items-center gap-2 text-sm text-white/60">
                        <CheckCircle2 size={13} style={{ color }} className="flex-shrink-0" />
                        {d}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
