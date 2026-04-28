import { Github, Linkedin, Mail, BarChart2 } from 'lucide-react';

type FooterContent = { name: string; year: number };
type AboutContent = { email: string; github: string; linkedin: string; kaggle: string };

export default function Footer({
  footer,
  about,
}: {
  footer: FooterContent;
  about: AboutContent;
}) {
  const socials = [
    { icon: Github, label: 'GitHub', href: about.github },
    { icon: Linkedin, label: 'LinkedIn', href: about.linkedin },
    { icon: BarChart2, label: 'Kaggle', href: about.kaggle },
    { icon: Mail, label: 'Email', href: `mailto:${about.email}` },
  ];

  return (
    <footer className="border-t border-zinc-800 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-zinc-500 text-sm">
          © {footer.year} {footer.name}. Built with{' '}
          <a
            href="https://nextjs.org"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-400 hover:text-cyan-400 transition-colors"
          >
            Next.js
          </a>
          .
        </p>

        <div className="flex items-center gap-1">
          {socials.map(({ icon: Icon, label, href }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('mailto') ? '_self' : '_blank'}
              rel="noopener noreferrer"
              aria-label={label}
              className="p-2 text-zinc-500 hover:text-cyan-400 transition-colors rounded-lg hover:bg-zinc-800/60"
            >
              <Icon size={17} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
