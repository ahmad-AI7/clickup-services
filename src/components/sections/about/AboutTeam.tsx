const team = [
  { name: 'Alex Morgan', role: 'Founder & Lead Consultant', initials: 'AM', color: '#7B68EE', bio: 'Ex-COO turned ClickUp architect. 7+ years in ops.' },
  { name: 'Priya Shah', role: 'Head of Implementation', initials: 'PS', color: '#FF6B9D', bio: 'Certified ClickUp specialist. 300+ workspaces built.' },
  { name: 'James Liu', role: 'Integration Engineer', initials: 'JL', color: '#00D4FF', bio: 'Full-stack dev. API & automation expert.' },
  { name: 'Sofia Reyes', role: 'Training Lead', initials: 'SR', color: '#06D6A0', bio: 'L&D specialist turned ClickUp trainer. Loves workshops.' },
  { name: 'Marcus Bell', role: 'Senior Consultant', initials: 'MB', color: '#FF8C42', bio: 'Strategy & process design. Ex-McKinsey.' },
  { name: 'Dana Kim', role: 'Client Success Manager', initials: 'DK', color: '#7B68EE', bio: 'Keeps clients thriving. Master of ongoing optimization.' },
];

export default function AboutTeam() {
  return (
    <section className="py-24" style={{ background: 'var(--cu-dark-2)' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="section-title mb-5">
            Meet the Team Behind{' '}
            <span className="gradient-text">Your Success</span>
          </h2>
          <p className="section-subtitle mx-auto text-center">
            Every ClickUpPro specialist has operated inside fast-growing companies — we speak your language.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {team.map(({ name, role, initials, color, bio }) => (
            <div key={name} className="glass-card p-7">
              <div className="flex items-center gap-4 mb-4">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-white font-bold text-lg flex-shrink-0"
                  style={{ background: color }}
                >
                  {initials}
                </div>
                <div>
                  <div className="font-bold text-white">{name}</div>
                  <div className="text-xs text-white/40 mt-0.5">{role}</div>
                </div>
              </div>
              <p className="text-sm text-white/55">{bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
