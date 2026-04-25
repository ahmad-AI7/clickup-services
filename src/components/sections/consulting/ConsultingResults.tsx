const results = [
  { value: '40%', label: 'Avg reduction in project delays', color: 'var(--cu-cyan)' },
  { value: '60%', label: 'Less time in status meetings', color: 'var(--cu-purple)' },
  { value: '2.8x', label: 'Faster team onboarding', color: 'var(--cu-green)' },
  { value: '$42k', label: 'Avg annual savings from automation', color: 'var(--cu-pink)' },
];

export default function ConsultingResults() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="section-title mb-5">
            Measurable Results,{' '}
            <span className="gradient-text-cyan">Every Time</span>
          </h2>
          <p className="section-subtitle mx-auto text-center">
            Our consulting isn't theoretical — it's measured. Here's what our clients consistently see after a strategic ClickUp engagement.
          </p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {results.map(({ value, label, color }) => (
            <div
              key={label}
              className="glass-card p-8 text-center"
            >
              <div
                className="text-5xl font-extrabold mb-3"
                style={{ color, fontFamily: 'Plus Jakarta Sans, sans-serif' }}
              >
                {value}
              </div>
              <div className="text-sm text-white/50">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
