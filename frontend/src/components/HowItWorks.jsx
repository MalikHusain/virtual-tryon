import React from 'react';
import { Upload, Cpu, Eye } from 'lucide-react';

const STEPS = [
  { icon: Upload, title: 'Upload photos',  desc: 'Upload a photo of yourself and the garment you want to try on.',           num: '01' },
  { icon: Cpu,    title: 'AI processes',   desc: 'Our AI detects your pose, segments the garment and blends them together.', num: '02' },
  { icon: Eye,    title: 'See the result', desc: 'Get a photorealistic preview and compare side-by-side with the original.', num: '03' },
];

const HowItWorks = () => (
  <section id="how" className="py-20 px-6">
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: 'var(--accent)' }}>
          Simple process
        </p>
        <h2
          className="text-3xl sm:text-4xl font-bold mb-3"
          style={{ fontFamily: "'Playfair Display', serif", color: 'var(--text-primary)' }}
        >
          How it works
        </h2>
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
          Three steps to see clothes on you before you buy
        </p>
      </div>

      <div className="grid sm:grid-cols-3 gap-6">
        {STEPS.map(({ icon: Icon, title, desc, num }, i) => (
          <div
            key={i}
            className="relative flex flex-col gap-4 p-6 rounded-2xl t-card animate-fade-up"
            style={{ animationDelay: `${i * 120}ms`, opacity: 0 }}
          >
            {/* Step number watermark */}
            <span
              className="absolute top-4 right-5 text-5xl font-bold select-none pointer-events-none"
              style={{ color: 'var(--accent-subtle)', lineHeight: 1 }}
            >
              {num}
            </span>

            {/* Icon */}
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center"
              style={{ background: 'var(--accent-subtle)', border: '1px solid var(--border-hover)' }}
            >
              <Icon size={22} style={{ color: 'var(--accent)' }} />
            </div>

            <div>
              <h3 className="font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>{title}</h3>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default HowItWorks;