import { MessageSquare } from 'lucide-react';

export default function ContactHero() {
  return (
    <section className="relative pt-36 pb-12 overflow-hidden">
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-48 opacity-20"
        style={{ background: 'radial-gradient(ellipse, var(--cu-purple) 0%, transparent 70%)', filter: 'blur(60px)' }}
      />
      <div className="max-w-2xl mx-auto px-6 text-center relative z-10">
        <div className="section-label mx-auto mb-6">
          <MessageSquare size={12} />
          Get In Touch
        </div>
        <h1 className="section-title mb-5">
          Start Your <span className="gradient-text">ClickUp Journey</span>
        </h1>
        <p className="section-subtitle mx-auto text-center">
          Tell us about your team and we'll put together a custom plan to transform how you work.
        </p>
      </div>
    </section>
  );
}
