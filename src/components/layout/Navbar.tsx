'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ChevronDown, Zap, Sun, Moon } from 'lucide-react';
import { useTheme } from './ThemeProvider';

const navLinks = [
  {
    label: 'Services',
    href: '/services',
    dropdown: [
      { label: 'Implementation', href: '/implementation', desc: 'Full ClickUp setup & deployment' },
      { label: 'Consulting',     href: '/consulting',     desc: 'Expert strategy & guidance' },
      { label: 'Training',       href: '/training',       desc: 'Team onboarding & workshops' },
      { label: 'Integrations',   href: '/integrations',   desc: 'Connect your entire stack' },
    ],
  },
  { label: 'Pricing', href: '/pricing' },
  { label: 'About',   href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();
  const { theme, toggle } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'py-3' : 'py-5'}`}
      style={{
        background: scrolled ? 'var(--nav-bg)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--nav-border)' : 'none',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center animate-pulse-glow"
            style={{ background: 'var(--gradient-primary)' }}
          >
            <Zap size={18} color="white" fill="white" />
          </div>
          <span className="text-xl font-bold" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', color: 'var(--text-1)' }}>
            Click<span className="gradient-text">Up</span>Pro
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) =>
            link.dropdown ? (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => setActiveDropdown(link.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all"
                  style={{ color: 'var(--text-2)' }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.color = 'var(--text-1)';
                    (e.currentTarget as HTMLElement).style.background = 'var(--nav-item-hover)';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.color = 'var(--text-2)';
                    (e.currentTarget as HTMLElement).style.background = 'transparent';
                  }}
                >
                  {link.label}
                  <ChevronDown
                    size={14}
                    className="transition-transform duration-200"
                    style={{ transform: activeDropdown === link.label ? 'rotate(180deg)' : 'none' }}
                  />
                </button>

                {activeDropdown === link.label && (
                  <div
                    className="absolute top-full left-0 mt-2 w-72 rounded-2xl p-2 shadow-2xl"
                    style={{
                      background: 'var(--nav-dropdown-bg)',
                      backdropFilter: 'blur(20px)',
                      border: '1px solid var(--border-accent)',
                    }}
                  >
                    {link.dropdown.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="flex flex-col gap-0.5 px-4 py-3 rounded-xl transition-all"
                        style={{ color: 'var(--text-1)' }}
                        onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = 'var(--nav-item-hover)')}
                        onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = 'transparent')}
                      >
                        <span className="text-sm font-semibold" style={{ color: 'var(--cu-purple)' }}>{item.label}</span>
                        <span className="text-xs" style={{ color: 'var(--text-3)' }}>{item.desc}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={link.label}
                href={link.href}
                className="px-4 py-2 rounded-xl text-sm font-medium transition-all"
                style={{
                  color: pathname === link.href ? 'var(--text-1)' : 'var(--text-2)',
                  background: pathname === link.href ? 'var(--nav-item-hover)' : 'transparent',
                }}
              >
                {link.label}
              </Link>
            )
          )}
        </div>

        {/* Right side: Theme toggle + CTAs */}
        <div className="hidden md:flex items-center gap-3">
          {/* Theme Toggle */}
          <button
            onClick={toggle}
            aria-label="Toggle theme"
            className="w-9 h-9 rounded-xl flex items-center justify-center transition-all"
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              color: 'var(--text-2)',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = 'var(--cu-purple)';
              (e.currentTarget as HTMLElement).style.color = 'var(--cu-purple)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)';
              (e.currentTarget as HTMLElement).style.color = 'var(--text-2)';
            }}
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <Link href="/contact" className="btn-secondary text-sm py-2.5 px-5">
            Talk to us
          </Link>
          <Link href="/pricing" className="btn-primary text-sm py-2.5 px-5">
            Get Started
          </Link>
        </div>

        {/* Mobile: Theme toggle + Hamburger */}
        <div className="md:hidden flex items-center gap-2">
          <button
            onClick={toggle}
            aria-label="Toggle theme"
            className="p-2 rounded-xl transition-all"
            style={{ color: 'var(--text-2)', background: 'var(--bg-card)', border: '1px solid var(--border)' }}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            className="p-2 rounded-xl transition-all"
            style={{ color: 'var(--text-2)' }}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          className="md:hidden mt-2 mx-4 rounded-2xl p-4"
          style={{
            background: 'var(--nav-dropdown-bg)',
            backdropFilter: 'blur(20px)',
            border: '1px solid var(--border-accent)',
          }}
        >
          {navLinks.map((link) =>
            link.dropdown ? (
              <div key={link.label}>
                <button
                  className="flex items-center justify-between w-full px-4 py-3 text-sm font-medium"
                  style={{ color: 'var(--text-2)' }}
                  onClick={() => setActiveDropdown(activeDropdown === link.label ? null : link.label)}
                >
                  {link.label}
                  <ChevronDown
                    size={14}
                    className="transition-transform"
                    style={{ transform: activeDropdown === link.label ? 'rotate(180deg)' : 'none' }}
                  />
                </button>
                {activeDropdown === link.label && (
                  <div className="pl-4 ml-4 mb-2" style={{ borderLeft: '1px solid var(--border)' }}>
                    {link.dropdown.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="block px-4 py-2.5 text-sm transition-colors"
                        style={{ color: 'var(--text-3)' }}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={link.label}
                href={link.href}
                className="block px-4 py-3 text-sm font-medium transition-colors"
                style={{ color: 'var(--text-2)' }}
              >
                {link.label}
              </Link>
            )
          )}
          <div className="mt-4 pt-4 flex flex-col gap-3" style={{ borderTop: '1px solid var(--border)' }}>
            <Link href="/contact" className="btn-secondary text-sm text-center justify-center">Talk to us</Link>
            <Link href="/pricing" className="btn-primary text-sm text-center justify-center">Get Started</Link>
          </div>
        </div>
      )}
    </nav>
  );
}
