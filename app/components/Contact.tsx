'use client';

import { useState, type FormEvent } from 'react';
import { Send, AlertCircle, CheckCircle, XCircle } from 'lucide-react';
import { useFadeIn } from '../hooks/useFadeIn';

type ContactContent = {
  heading: string;
  subheading: string;
  email: string;
};

type Status = 'idle' | 'sending' | 'success' | 'error';

export default function Contact({ contact }: { contact: ContactContent }) {
  const { ref, isVisible } = useFadeIn();
  const [status, setStatus] = useState<Status>('idle');

  const web3Key = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!web3Key) return;

    const form = e.currentTarget;
    setStatus('sending');

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: new FormData(form),
      });
      const json = (await res.json()) as { success: boolean };
      if (json.success) {
        setStatus('success');
        form.reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  const inputClass =
    'w-full bg-zinc-800/60 border border-zinc-700 rounded-lg px-4 py-3 text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-cyan-500 transition-colors';

  return (
    <section
      id="contact"
      ref={ref}
      className={`py-24 bg-zinc-900/40 fade-in ${isVisible ? 'fade-in-visible' : ''}`}
    >
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-zinc-100 mb-4 text-center">
          {contact.heading}
        </h2>
        <p className="text-zinc-400 text-center mb-12">{contact.subheading}</p>

        {!web3Key && (
          <div className="mb-8 flex items-start gap-3 bg-amber-500/10 border border-amber-500/30 rounded-lg p-4 text-amber-400 text-sm">
            <AlertCircle size={18} className="flex-shrink-0 mt-0.5" />
            <span>
              Contact form not configured. Add{' '}
              <code className="font-mono bg-amber-500/10 px-1 rounded">
                NEXT_PUBLIC_WEB3FORMS_KEY
              </code>{' '}
              to{' '}
              <code className="font-mono bg-amber-500/10 px-1 rounded">.env.local</code> to
              enable submissions. Get a free key at{' '}
              <a
                href="https://web3forms.com"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-amber-300"
              >
                web3forms.com
              </a>
              .
            </span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          {web3Key && <input type="hidden" name="access_key" value={web3Key} />}
          <input type="hidden" name="subject" value="New portfolio message" />
          {/* honeypot */}
          <input type="checkbox" name="botcheck" className="hidden" aria-hidden="true" />

          <div>
            <label htmlFor="contact-name" className="block text-sm font-medium text-zinc-300 mb-1.5">
              Name
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              placeholder="Your name"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="contact-email" className="block text-sm font-medium text-zinc-300 mb-1.5">
              Email
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              placeholder="your@email.com"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="contact-message" className="block text-sm font-medium text-zinc-300 mb-1.5">
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={5}
              placeholder="Tell me about your project or just say hello…"
              className={`${inputClass} resize-none`}
            />
          </div>

          {status === 'success' && (
            <div className="flex items-center gap-2 text-cyan-400 text-sm bg-cyan-500/10 border border-cyan-500/20 rounded-lg px-4 py-3">
              <CheckCircle size={16} />
              Message sent! I&apos;ll get back to you soon.
            </div>
          )}
          {status === 'error' && (
            <div className="flex items-center gap-2 text-red-400 text-sm bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-3">
              <XCircle size={16} />
              Something went wrong. Please email me directly at{' '}
              <a href={`mailto:${contact.email}`} className="underline hover:text-red-300">
                {contact.email}
              </a>
              .
            </div>
          )}

          <button
            type="submit"
            disabled={!web3Key || status === 'sending'}
            className="w-full flex items-center justify-center gap-2 bg-cyan-500 hover:bg-cyan-400 disabled:opacity-50 disabled:cursor-not-allowed text-zinc-950 font-semibold px-6 py-3 rounded-lg transition-colors"
          >
            <Send size={16} />
            {status === 'sending' ? 'Sending…' : 'Send Message'}
          </button>
        </form>
      </div>
    </section>
  );
}
