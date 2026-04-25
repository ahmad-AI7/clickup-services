const stats = [
  { value: '500+', label: 'Workspaces Deployed',      color: 'var(--cu-purple)' },
  { value: '98%',  label: 'Client Satisfaction Rate', color: 'var(--cu-pink)' },
  { value: '3x',   label: 'Average Productivity Gain',color: 'var(--cu-cyan)' },
  { value: '48h',  label: 'Avg. Go-Live Time',        color: 'var(--cu-green)' },
];

const logos = ['Shopify', 'HubSpot', 'Slack', 'Salesforce', 'Notion', 'Asana'];

export default function StatsSection() {
  return (
    <section className="py-20" style={{ background: 'var(--bg-2)' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {stats.map(({ value, label, color }) => (
            <div key={label} className="text-center p-8 rounded-2xl hover-lift"
              style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
              <div className="text-4xl md:text-5xl font-extrabold mb-2"
                style={{ color, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                {value}
              </div>
              <div className="text-sm" style={{ color: 'var(--text-3)' }}>{label}</div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <p className="text-sm uppercase tracking-widest mb-8" style={{ color: 'var(--text-4)' }}>
            Trusted by teams at industry leaders
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8">
            {logos.map((logo) => (
              <div key={logo} className="px-6 py-3 rounded-xl font-semibold text-sm transition-colors"
                style={{ background: 'var(--bg-hover)', border: '1px solid var(--border)', color: 'var(--text-4)' }}>
                {logo}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
