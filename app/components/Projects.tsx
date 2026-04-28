'use client';

import Image from 'next/image';
import { Github, ExternalLink } from 'lucide-react';
import { useFadeIn } from '../hooks/useFadeIn';

type Project = {
  slug: string;
  title: string;
  category: string;
  description: string;
  image: string;
  github: string;
  demo: string;
};

type ProjectsContent = {
  heading: string;
  items: Project[];
};

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="bg-zinc-800/60 rounded-xl overflow-hidden border border-zinc-700/50 hover:border-cyan-500/40 transition-all duration-300 hover:-translate-y-1 group flex flex-col">
      <div className="relative h-48 overflow-hidden">
        <Image
          src={project.image}
          alt={`${project.title} preview`}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          unoptimized
        />
      </div>
      <div className="p-6 flex flex-col flex-1">
        <span className="inline-block bg-cyan-500/10 text-cyan-400 text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full mb-3 border border-cyan-500/20 self-start">
          {project.category}
        </span>
        <h3 className="text-zinc-100 font-semibold text-lg mb-2">{project.title}</h3>
        <p className="text-zinc-400 text-sm leading-relaxed mb-4 flex-1">
          {project.description}
        </p>
        <div className="flex items-center gap-4 pt-2 border-t border-zinc-700/50">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} GitHub repository`}
            className="flex items-center gap-1.5 text-zinc-400 hover:text-cyan-400 transition-colors text-sm"
          >
            <Github size={15} />
            Code
          </a>
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} live demo`}
              className="flex items-center gap-1.5 text-zinc-400 hover:text-cyan-400 transition-colors text-sm"
            >
              <ExternalLink size={15} />
              Demo
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects({ projects }: { projects: ProjectsContent }) {
  const { ref, isVisible } = useFadeIn();

  return (
    <section
      id="projects"
      ref={ref}
      className={`py-24 fade-in ${isVisible ? 'fade-in-visible' : ''}`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-zinc-100 mb-12 text-center">
          {projects.heading}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.items.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
