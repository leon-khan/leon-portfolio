'use client';

import Image from 'next/image';
import { MessageCircle } from 'lucide-react';
import { useFadeIn } from '../hooks/useFadeIn';

type HeroContent = {
  greeting: string;
  name: string;
  tagline: string;
  bio: string;
  whatsappUrl: string;
  profilePhoto: string;
};

export default function Hero({ hero }: { hero: HeroContent }) {
  const { ref, isVisible } = useFadeIn();

  return (
    <section
      id="home"
      ref={ref}
      className={`min-h-screen flex items-center pt-16 fade-in ${
        isVisible ? 'fade-in-visible' : ''
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20">
        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-12">
          {/* Text */}
          <div className="flex-1 text-center md:text-left">
            <p className="text-zinc-400 text-lg mb-2">{hero.greeting}</p>
            <h1 className="text-5xl sm:text-6xl font-bold text-cyan-400 mb-4 leading-tight">
              {hero.name}
            </h1>
            <p className="text-xl sm:text-2xl text-zinc-300 font-medium mb-6">
              {hero.tagline}
            </p>
            <p className="text-zinc-400 max-w-lg leading-relaxed mb-8 mx-auto md:mx-0">
              {hero.bio}
            </p>
            <a
              href={hero.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-semibold px-6 py-3 rounded-lg transition-colors"
            >
              <MessageCircle size={18} />
              Let&apos;s Talk
            </a>
          </div>

          {/* Profile photo */}
          <div className="flex-shrink-0">
            <div className="relative w-56 h-56 sm:w-72 sm:h-72 rounded-full overflow-hidden ring-4 ring-cyan-500/30 ring-offset-4 ring-offset-zinc-950">
              <Image
                src={hero.profilePhoto}
                alt={`${hero.name} profile photo`}
                fill
                className="object-cover"
                priority
                unoptimized
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
