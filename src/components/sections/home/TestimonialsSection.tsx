import { Star, Quote } from 'lucide-react';

const testimonials = [
  { name: 'Sarah Chen',    role: 'Head of Operations', company: 'TechFlow Inc.',    avatar: 'SC', color: '#7B68EE', rating: 5, text: 'ClickUpPro completely transformed our project management. We went from chaotic spreadsheets to a fully automated ClickUp workspace in under a week. Our team saves 10+ hours every week now.' },
  { name: 'Marcus Rivera', role: 'CEO',                company: 'Velocity Agency',  avatar: 'MR', color: '#FF2DDB', rating: 5, text: "The consulting sessions were eye-opening. They didn't just set up ClickUp — they redesigned our entire delivery process around it. Our client satisfaction scores jumped 40% in 3 months." },
  { name: 'Priya Patel',   role: 'Product Manager',   company: 'BuildScale SaaS',  avatar: 'PP', color: '#00D4FF', rating: 5, text: "We tried to implement ClickUp ourselves and failed twice. ClickUpPro got us live in 48 hours with a system our entire team actually uses. The training sessions made all the difference." },
  { name: "James O'Brien", role: 'Dir. of Engineering',company: 'NorthStar Labs',  avatar: 'JO', color: '#06D6A0', rating: 5, text: 'The Zapier + ClickUp automations they built for us saved our dev team from 15 hours of manual status updates per week. The ROI was clear within the first month.' },
  { name: 'Aisha Kone',    role: 'Founder',            company: 'Luminary Creative',avatar: 'AK', color: '#FF8C42', rating: 5, text: "As a small agency, I was worried ClickUp would be overkill. ClickUpPro built us a lean, beautiful workspace that's scaled perfectly as we've grown from 3 to 18 people." },
  { name: 'Daniel Wu',     role: 'COO',                company: 'Zenith Logistics', avatar: 'DW', color: '#7B68EE', rating: 5, text: 'Our implementation was complex — 8 departments, 3 countries. ClickUpPro handled every requirement with professionalism. Their ongoing support keeps us optimized as we grow.' },
];

export default function TestimonialsSection() {
  return (
    <section className="py-24 relative overflow-hidden" id="testimonials">
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <div className="section-label mx-auto mb-5"><Star size={12} fill="currentColor" /> Client Stories</div>
          <h2 className="section-title mb-5">Real Results from <span className="gradient-text">Real Teams</span></h2>
          <p className="section-subtitle mx-auto text-center">
            Don't take our word for it — hear from the teams who transformed how they work with ClickUpPro.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map(({ name, role, company, avatar, color, rating, text }) => (
            <div key={name} className="glass-card p-7 flex flex-col gap-5">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
                    style={{ background: color }}>{avatar}</div>
                  <div>
                    <div className="text-sm font-semibold" style={{ color: 'var(--text-1)' }}>{name}</div>
                    <div className="text-xs" style={{ color: 'var(--text-3)' }}>{role} · {company}</div>
                  </div>
                </div>
                <Quote size={20} style={{ color: 'var(--text-4)' }} className="flex-shrink-0 mt-1" />
              </div>
              <div className="flex gap-0.5">
                {Array.from({ length: rating }).map((_, i) => (
                  <Star key={i} size={13} fill="#FFD700" color="#FFD700" />
                ))}
              </div>
              <p className="text-sm leading-relaxed flex-1" style={{ color: 'var(--text-2)' }}>"{text}"</p>
            </div>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-3 gap-6 max-w-2xl mx-auto text-center">
          {[
            { value: '4.9/5', label: 'Avg. Rating' },
            { value: '500+',  label: 'Happy Clients' },
            { value: '100%',  label: 'Would Recommend' },
          ].map(({ value, label }) => (
            <div key={label}>
              <div className="text-3xl font-extrabold gradient-text mb-1"
                style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{value}</div>
              <div className="text-xs" style={{ color: 'var(--text-3)' }}>{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
