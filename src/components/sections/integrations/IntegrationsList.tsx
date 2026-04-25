const integrationCategories = [
  {
    category: 'Communication',
    color: 'var(--cu-purple)',
    tools: ['Slack', 'Microsoft Teams', 'Zoom', 'Loom', 'Discord'],
  },
  {
    category: 'CRM & Sales',
    color: 'var(--cu-cyan)',
    tools: ['HubSpot', 'Salesforce', 'Pipedrive', 'ActiveCampaign', 'Copper'],
  },
  {
    category: 'Development',
    color: 'var(--cu-green)',
    tools: ['GitHub', 'GitLab', 'Jira', 'Sentry', 'Figma'],
  },
  {
    category: 'Productivity',
    color: 'var(--cu-pink)',
    tools: ['Google Workspace', 'Notion', 'Airtable', 'Confluence', 'Miro'],
  },
  {
    category: 'Automation',
    color: 'var(--cu-orange)',
    tools: ['Zapier', 'Make (Integromat)', 'n8n', 'Workato', 'Pabbly'],
  },
  {
    category: 'Finance & HR',
    color: 'var(--cu-purple)',
    tools: ['QuickBooks', 'Xero', 'BambooHR', 'Gusto', 'Rippling'],
  },
];

export default function IntegrationsList() {
  return (
    <section className="py-24" style={{ background: 'var(--cu-dark-2)' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="section-title mb-5">
            1,000+ Integrations,{' '}
            <span className="gradient-text-orange">One Workspace</span>
          </h2>
          <p className="section-subtitle mx-auto text-center">
            We connect ClickUp to every tool your team depends on — no data silos, no context switching.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {integrationCategories.map(({ category, color, tools }) => (
            <div key={category} className="glow-card p-7">
              <div
                className="text-xs font-bold uppercase tracking-widest mb-5"
                style={{ color }}
              >
                {category}
              </div>
              <div className="space-y-2">
                {tools.map((tool) => (
                  <div
                    key={tool}
                    className="flex items-center gap-3 p-3 rounded-xl"
                    style={{ background: 'rgba(255,255,255,0.04)' }}
                  >
                    <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: color }} />
                    <span className="text-sm text-white/70">{tool}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
