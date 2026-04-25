import { Mail, Phone, MapPin, Clock, Calendar, MessageSquare } from 'lucide-react';

const contactDetails = [
  { icon: Mail,   label: 'Email',         value: 'hello@clickuppro.com',              color: 'var(--cu-purple)' },
  { icon: Phone,  label: 'Phone',         value: '+1 (555) 123-4567',                 color: 'var(--cu-cyan)' },
  { icon: MapPin, label: 'Location',      value: 'San Francisco, CA (Remote-first)',  color: 'var(--cu-green)' },
  { icon: Clock,  label: 'Response Time', value: 'Within 1 business day',             color: 'var(--cu-pink)' },
];

const quickActions = [
  { icon: Calendar,      title: 'Book a Free Call',  desc: '30-minute strategy session with a ClickUp expert — no commitment.', color: 'var(--cu-purple)' },
  { icon: MessageSquare, title: 'Send a Message',    desc: "Fill out the form and we'll craft a custom proposal for your team.", color: 'var(--cu-cyan)' },
];

export default function ContactInfo() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-3" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', color: 'var(--text-1)' }}>
          Let's talk about your ClickUp goals
        </h2>
        <p className="leading-relaxed text-sm" style={{ color: 'var(--text-2)' }}>
          Whether you're starting from scratch or optimizing an existing workspace, we'd love to hear
          about your team and show you what's possible.
        </p>
      </div>

      <div className="space-y-3">
        {quickActions.map(({ icon: Icon, title, desc, color }) => (
          <div key={title} className="flex gap-4 p-5 rounded-2xl"
            style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: 'var(--bg-hover)' }}>
              <Icon size={18} style={{ color }} />
            </div>
            <div>
              <div className="font-semibold text-sm mb-1" style={{ color: 'var(--text-1)' }}>{title}</div>
              <div className="text-xs" style={{ color: 'var(--text-3)' }}>{desc}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-2xl p-6 space-y-4"
        style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
        {contactDetails.map(({ icon: Icon, label, value, color }) => (
          <div key={label} className="flex items-center gap-4">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: 'var(--bg-hover)' }}>
              <Icon size={15} style={{ color }} />
            </div>
            <div>
              <div className="text-xs mb-0.5" style={{ color: 'var(--text-4)' }}>{label}</div>
              <div className="text-sm" style={{ color: 'var(--text-1)' }}>{value}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
