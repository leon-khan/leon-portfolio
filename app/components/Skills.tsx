'use client';

import { Download } from 'lucide-react';
import { useFadeIn } from '../hooks/useFadeIn';

type SkillGroup = { label: string; items: string[] };

type SkillsContent = {
  heading: string;
  groups: SkillGroup[];
  cvUrl: string;
};

export default function Skills({ skills }: { skills: SkillsContent }) {
  const { ref, isVisible } = useFadeIn();

  return (
    <section
      id="skills"
      ref={ref}
      className={`py-24 bg-zinc-900/40 fade-in ${isVisible ? 'fade-in-visible' : ''}`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-zinc-100 mb-12 text-center">
          {skills.heading}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {skills.groups.map((group) => (
            <div
              key={group.label}
              className="bg-zinc-800/60 rounded-xl p-6 border border-zinc-700/50 hover:border-cyan-500/40 transition-colors"
            >
              <h3 className="text-cyan-400 font-semibold text-xs uppercase tracking-widest mb-4">
                {group.label}
              </h3>
              <ul className="flex flex-wrap gap-2" role="list">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="bg-zinc-700/60 text-zinc-300 text-sm px-3 py-1 rounded-full"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="text-center">
          <a
            href={skills.cvUrl}
            download
            className="inline-flex items-center gap-2 border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-zinc-950 font-semibold px-6 py-3 rounded-lg transition-colors"
          >
            <Download size={18} />
            Download CV
          </a>
        </div>
      </div>
    </section>
  );
}
