'use client';

import { Github, Linkedin, Mail, BarChart2 } from 'lucide-react';
import { useFadeIn } from '../hooks/useFadeIn';

type AboutContent = {
  heading: string;
  body: string;
  email: string;
  github: string;
  linkedin: string;
  kaggle: string;
};

export default function About({ about }: { about: AboutContent }) {
  const { ref, isVisible } = useFadeIn();

  const socials = [
    { icon: Github, label: 'GitHub', href: about.github },
    { icon: Linkedin, label: 'LinkedIn', href: about.linkedin },
    { icon: BarChart2, label: 'Kaggle', href: about.kaggle },
    { icon: Mail, label: 'Email', href: `mailto:${about.email}` },
  ];

  return (
    <section
      id="about"
      ref={ref}
      className={`py-24 fade-in ${isVisible ? 'fade-in-visible' : ''}`}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-zinc-100 mb-12 text-center">
          {about.heading}
        </h2>

        <div className="space-y-6">
          {about.body.split('\n\n').map((paragraph, i) => (
            <p key={i} className="text-zinc-400 leading-relaxed text-lg">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center gap-6 justify-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-semibold px-6 py-3 rounded-lg transition-colors"
          >
            Contact Me
          </a>

          <div className="flex items-center gap-2">
            {socials.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('mailto') ? '_self' : '_blank'}
                rel="noopener noreferrer"
                aria-label={label}
                className="p-2 text-zinc-400 hover:text-cyan-400 transition-colors rounded-lg hover:bg-zinc-800/60"
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
