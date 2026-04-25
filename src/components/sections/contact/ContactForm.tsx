'use client';

import { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';

const services = ['ClickUp Implementation','ClickUp Consulting','Team Training','Integrations & Automation','Ongoing Support','Other'];

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', company: '', teamSize: '', service: '', message: '' });

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-24 px-6 text-center">
        <div className="w-20 h-20 rounded-full flex items-center justify-center mb-6 animate-pulse-glow"
          style={{ background: 'rgba(6,214,160,0.12)', border: '2px solid var(--cu-green)' }}>
          <CheckCircle2 size={36} style={{ color: 'var(--cu-green)' }} />
        </div>
        <h2 className="text-2xl font-bold mb-3" style={{ color: 'var(--text-1)' }}>Message Sent!</h2>
        <p className="max-w-sm" style={{ color: 'var(--text-3)' }}>
          We'll review your request and get back to you within 1 business day to schedule your free strategy call.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-5">
      <div className="grid md:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-2)' }}>Full Name *</label>
          <input type="text" required placeholder="Sarah Chen" className="form-input"
            value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-2)' }}>Work Email *</label>
          <input type="email" required placeholder="sarah@company.com" className="form-input"
            value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </div>
      </div>
      <div className="grid md:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-2)' }}>Company</label>
          <input type="text" placeholder="TechFlow Inc." className="form-input"
            value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-2)' }}>Team Size</label>
          <select className="form-input" value={form.teamSize} onChange={(e) => setForm({ ...form, teamSize: e.target.value })}>
            <option value="">Select team size</option>
            {['1–10','11–50','51–200','201–500','500+'].map((s) => <option key={s} value={s}>{s} people</option>)}
          </select>
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-2)' }}>Service Interested In</label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          {services.map((s) => (
            <button key={s} type="button" onClick={() => setForm({ ...form, service: s })}
              className="px-3 py-2.5 rounded-xl text-xs font-medium transition-all text-center"
              style={{
                background: form.service === s ? 'rgba(123,104,238,0.15)' : 'var(--bg-hover)',
                border: form.service === s ? '1px solid var(--cu-purple)' : '1px solid var(--border)',
                color: form.service === s ? 'var(--cu-purple)' : 'var(--text-3)',
              }}>
              {s}
            </button>
          ))}
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-2)' }}>Tell us about your situation</label>
        <textarea rows={5} placeholder="Describe your current ClickUp setup, what's not working, and what you'd like to achieve..."
          className="form-input resize-none"
          value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
      </div>
      <button type="submit" className="btn-primary w-full justify-center text-base py-4">
        Send Message <Send size={16} />
      </button>
      <p className="text-center text-xs" style={{ color: 'var(--text-4)' }}>We respond within 1 business day. No spam, ever.</p>
    </form>
  );
}
