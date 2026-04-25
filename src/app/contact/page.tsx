import type { Metadata } from 'next';
import ContactHero from '@/components/sections/contact/ContactHero';
import ContactForm from '@/components/sections/contact/ContactForm';
import ContactInfo from '@/components/sections/contact/ContactInfo';

export const metadata: Metadata = {
  title: 'Contact ClickUpPro — Book a Free Strategy Call',
  description:
    'Get in touch with ClickUpPro. Book a free 30-minute strategy call or send us a message. We respond within 1 business day.',
};

export default function ContactPage() {
  return (
    <main>
      <ContactHero />
      <section className="py-12 pb-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-5 gap-12 items-start">
            {/* Info sidebar */}
            <div className="lg:col-span-2">
              <ContactInfo />
            </div>
            {/* Form */}
            <div
              className="lg:col-span-3 rounded-2xl p-8 md:p-10"
              style={{
                background: 'var(--cu-dark-3)',
                border: '1px solid var(--cu-border-light)',
              }}
            >
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
