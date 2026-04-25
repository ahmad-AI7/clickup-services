import Link from 'next/link';
import { Zap, Globe, Share2, PlayCircle, Code, Mail, Phone, MapPin, ArrowRight } from 'lucide-react';

const footerLinks = {
  Services: [
    { label: 'Implementation', href: '/implementation' },
    { label: 'Consulting',     href: '/consulting' },
    { label: 'Training',       href: '/training' },
    { label: 'Integrations',   href: '/integrations' },
  ],
  Company: [
    { label: 'About Us', href: '/about' },
    { label: 'Pricing',  href: '/pricing' },
    { label: 'Contact',  href: '/contact' },
    { label: 'Blog',     href: '#' },
  ],
  Resources: [
    { label: 'ClickUp Docs', href: 'https://docs.clickup.com', external: true },
    { label: 'Case Studies', href: '#' },
    { label: 'Webinars',     href: '#' },
    { label: 'Free Audit',   href: '/contact' },
  ],
};

const socials = [
  { icon: Share2,     href: '#', label: 'Twitter/X' },
  { icon: Globe,      href: '#', label: 'LinkedIn' },
  { icon: PlayCircle, href: '#', label: 'YouTube' },
  { icon: Code,       href: '#', label: 'GitHub' },
];

export default function Footer() {
  return (
    <footer style={{ background: 'var(--bg-2)', borderTop: '1px solid var(--border)' }}>

      {/* CTA Banner */}
      <div className="relative overflow-hidden" style={{ background: 'var(--gradient-primary)', padding: '60px 24px' }}>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4"
            style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
            Ready to transform how your team works?
          </h2>
          <p className="text-white/80 text-lg mb-8">
            Get a free ClickUp workspace audit and custom implementation plan — no commitment needed.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/contact"
              className="font-bold px-8 py-3.5 rounded-xl transition-all flex items-center gap-2"
              style={{ background: 'white', color: 'var(--cu-purple)' }}>
              Get Free Audit <ArrowRight size={18} />
            </Link>
            <Link href="/pricing"
              className="font-semibold px-8 py-3.5 rounded-xl transition-all"
              style={{ border: '1px solid rgba(255,255,255,0.3)', color: 'white' }}>
              View Pricing
            </Link>
          </div>
        </div>
        <div className="absolute top-[-40px] right-[-40px] w-40 h-40 rounded-full"
          style={{ background: 'rgba(255,255,255,0.2)', filter: 'blur(60px)' }} />
        <div className="absolute bottom-[-40px] left-[-40px] w-40 h-40 rounded-full"
          style={{ background: 'rgba(255,255,255,0.2)', filter: 'blur(60px)' }} />
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">

          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: 'var(--gradient-primary)' }}>
                <Zap size={20} color="white" fill="white" />
              </div>
              <span className="text-xl font-bold" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', color: 'var(--text-1)' }}>
                Click<span className="gradient-text">Up</span>Pro
              </span>
            </Link>
            <p className="text-sm leading-relaxed mb-6 max-w-sm" style={{ color: 'var(--text-3)' }}>
              The #1 certified ClickUp partner for businesses that want to work smarter.
              From setup to scale — we make ClickUp work for you.
            </p>

            <div className="space-y-3 mb-8">
              {[
                { icon: Mail,   text: 'hello@clickuppro.com' },
                { icon: Phone,  text: '+1 (555) 123-4567' },
                { icon: MapPin, text: 'San Francisco, CA' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-3 text-sm" style={{ color: 'var(--text-3)' }}>
                  <Icon size={15} style={{ color: 'var(--cu-purple)' }} className="flex-shrink-0" />
                  {text}
                </div>
              ))}
            </div>

            <div className="flex items-center gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <Link key={label} href={href} aria-label={label}
                  className="w-9 h-9 rounded-lg flex items-center justify-center transition-all"
                  style={{ background: 'var(--bg-hover)', border: '1px solid var(--border)', color: 'var(--text-3)' }}>
                  <Icon size={16} />
                </Link>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold text-sm mb-5 uppercase tracking-wider" style={{ color: 'var(--text-1)' }}>
                {title}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href}
                      {...('external' in link ? { target: '_blank', rel: 'noreferrer' } : {})}
                      className="text-sm transition-colors"
                      style={{ color: 'var(--text-3)' }}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="gradient-divider mt-14 mb-8" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm" style={{ color: 'var(--text-4)' }}>
            © {new Date().getFullYear()} ClickUpPro. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-sm" style={{ color: 'var(--text-4)' }}>
            <span>Not affiliated with</span>
            <span className="gradient-text font-semibold">ClickUp™</span>
          </div>
          <div className="flex items-center gap-6">
            {['Privacy', 'Terms', 'Cookies'].map((t) => (
              <Link key={t} href="#" className="text-sm transition-colors" style={{ color: 'var(--text-4)' }}>
                {t}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
