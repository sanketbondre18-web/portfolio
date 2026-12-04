import { useState, type FormEvent } from 'react';
import { ArrowUpRight, ExternalLink, Github, Linkedin, Mail, Send } from 'lucide-react';
import Section from './Section';
import ProjectModal from './ProjectModal';
import BatLogo from './BatLogo';
import { profile, projects, skills, type Project } from '../data/portfolio';

const linkClass =
  'inline-flex items-center gap-2 border-b border-bone/30 pb-1 text-sm text-bone/80 transition hover:border-blood hover:text-bone focus-visible:outline-blood';

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formNotice, setFormNotice] = useState<string | null>(null);

  const handleContactSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${senderName.trim() || 'Visitor'}`,
    );
    const body = encodeURIComponent(
      `Name: ${senderName.trim()}\nEmail: ${senderEmail.trim()}\n\n${message.trim()}`,
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setFormNotice('Opening your email client with this message.');
  };

  return (
    <main className="relative overflow-hidden bg-ink">
      {/* A thin dark-to-ink fade marks the move from the reveal into the portfolio */}
      <div className="h-32 bg-gradient-to-b from-transparent to-ink" aria-hidden="true" />

      {/* Subtle Gotham divider */}
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-6 opacity-75" aria-hidden="true">
        <span className="h-px flex-1 bg-gradient-to-r from-transparent via-steel to-steel/40" />
        <BatLogo className="h-3.5 w-auto text-blood/80" />
        <span className="h-px flex-1 bg-gradient-to-l from-transparent via-steel to-steel/40" />
      </div>

      {/* Scattered background bat watermarks for subtle Gotham atmosphere */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <BatLogo className="absolute -right-12 top-[24rem] h-28 w-auto -rotate-12 text-blood/[0.045]" />
        <BatLogo className="absolute left-[6%] top-[36rem] h-14 w-auto rotate-12 text-bone/[0.03]" />
        <BatLogo className="absolute -left-10 top-[62rem] h-20 w-auto rotate-6 text-bone/[0.03]" />
        <BatLogo className="absolute right-[10%] top-[78rem] h-14 w-auto -rotate-6 text-blood/[0.04]" />
        <BatLogo className="absolute right-[8%] top-[98rem] h-16 w-auto rotate-12 text-blood/[0.05]" />
        <BatLogo className="absolute left-[4%] top-[116rem] h-12 w-auto -rotate-12 text-blood/[0.04]" />
        <BatLogo className="absolute left-[12%] top-[132rem] h-24 w-auto -rotate-6 text-bone/[0.025]" />
        <BatLogo className="absolute right-[5%] top-[154rem] h-20 w-auto rotate-6 text-bone/[0.03]" />
      </div>

      {/* 01 — ABOUT: The Man Behind The Mask */}
      <Section id="about" eyebrow="01 — Identity" title="The Man Behind The Mask">
        <div className="grid items-start gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-6">
            <p className="font-serif text-2xl italic leading-snug text-bone/90 md:text-3xl">
              {profile.role}
            </p>
            <p className="text-sm uppercase tracking-[0.22em] text-bone/50">
              {profile.tagline}
            </p>
            <div className="space-y-5 pt-2 text-base leading-relaxed text-bone/75 md:text-lg">
              {profile.about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-sm lg:ml-auto">
            <div className="group relative overflow-hidden rounded-2xl border border-steel bg-charcoal">
              <img
                src={profile.portrait}
                alt="Portrait of Sanket Bondre"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover object-top grayscale-[18%] contrast-[1.06] transition duration-700 group-hover:scale-[1.02] group-hover:grayscale-0"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
                <div>
                  <p className="font-sans text-[0.65rem] uppercase tracking-[0.3em] text-blood">
                    PCCOE · Pune
                  </p>
                  <p className="mt-1 font-serif text-lg text-bone">{profile.name}</p>
                </div>
                <BatLogo className="h-3.5 w-auto text-blood/70" />
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* 02 — PROJECTS: Selected Works */}
      <Section id="projects" eyebrow="02 — Selected Works" title="Projects">
        <div className="space-y-10">
          {projects.map((p) => (
            <article
              key={p.id}
              className="group relative overflow-hidden rounded-2xl border border-steel bg-charcoal p-6 transition-colors duration-500 hover:border-blood/60 md:p-10"
            >
              <BatLogo className="pointer-events-none absolute -right-4 -bottom-3 h-16 w-auto -rotate-12 text-bone/[0.035] transition-colors duration-500 group-hover:text-blood/[0.08]" />
              <div className="flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <p className="font-sans text-[0.68rem] uppercase tracking-[0.28em] text-blood">
                      {p.category}
                    </p>
                    <span className="rounded-full border border-steel/80 bg-ink/80 px-3 py-1 font-sans text-[0.65rem] uppercase tracking-[0.25em] text-bone/75">
                      {p.number}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-4xl tracking-wide text-bone md:text-5xl">
                    {p.title}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-bone/75">
                    {p.summary}
                  </p>

                  <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technology stack">
                    {p.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full border border-steel bg-ink/50 px-3.5 py-1 text-xs text-bone/75"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-steel/80 pt-6">
                  <div className="flex flex-wrap items-center gap-6">
                    {p.github ? (
                      <a className={linkClass} href={p.github} target="_blank" rel="noreferrer">
                        <Github size={16} aria-hidden="true" /> GitHub
                      </a>
                    ) : (
                      <span className="text-xs uppercase tracking-[0.2em] text-bone/45">
                        GitHub: Placeholder
                      </span>
                    )}

                    {p.demo ? (
                      <a className={linkClass} href={p.demo} target="_blank" rel="noreferrer">
                        <ExternalLink size={16} aria-hidden="true" /> Live Demo
                      </a>
                    ) : null}
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(p)}
                    className="inline-flex items-center gap-2 rounded-full border border-steel bg-ink/70 px-4 py-2 font-sans text-xs uppercase tracking-[0.2em] text-bone/90 transition hover:border-blood hover:bg-blood/15 hover:text-bone"
                  >
                    View Details <ArrowUpRight size={14} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* 03 — SKILLS: My Arsenal */}
      <Section id="skills" eyebrow="03 — My Arsenal" title="Technical Skills">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((category) => (
            <div
              key={category.group}
              className="group relative overflow-hidden rounded-2xl border border-steel bg-charcoal/70 p-6 transition-colors hover:border-blood/50"
            >
              <BatLogo className="pointer-events-none absolute -right-3 -bottom-2 h-12 w-auto -rotate-12 text-bone/[0.03] transition-colors duration-500 group-hover:text-blood/[0.08]" />
              <p className="font-sans text-[0.65rem] uppercase tracking-[0.28em] text-blood">
                {category.subtitle}
              </p>
              <h3 className="mt-2 font-display text-3xl tracking-wide text-bone">
                {category.group}
              </h3>
              <ul className="mt-5 space-y-2.5">
                {category.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 border-b border-steel/60 pb-2.5 text-sm text-bone/85 last:border-b-0 last:pb-0"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-blood/80" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* 04 — CONTACT */}
      <Section id="contact" eyebrow="04 — Signal" title="Contact">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div className="space-y-6">
            <h3 className="font-serif text-3xl italic leading-snug text-bone/95 md:text-4xl">
              Have an interesting idea? Let&apos;s build something.
            </h3>
            <p className="max-w-md text-base leading-relaxed text-bone/70">
              Whether it&apos;s an AI experiment, a software project, or a collaboration, feel free
              to reach out.
            </p>

            <div className="flex flex-col items-start gap-4 pt-2">
              <a className={linkClass} href={`mailto:${profile.email}`}>
                <Mail size={16} aria-hidden="true" /> {profile.email}
              </a>
              <a className={linkClass} href={profile.github} target="_blank" rel="noreferrer">
                <Github size={16} aria-hidden="true" /> github.com/sanketbondre18-web
              </a>
              <a className={linkClass} href={profile.linkedin} target="_blank" rel="noreferrer">
                <Linkedin size={16} aria-hidden="true" /> linkedin.com/in/sanketbondre18
              </a>
            </div>
          </div>

          <form
            onSubmit={handleContactSubmit}
            className="relative space-y-4 overflow-hidden rounded-2xl border border-steel bg-charcoal/80 p-6 md:p-8"
          >
            <BatLogo className="pointer-events-none absolute -right-4 -top-2 h-14 w-auto rotate-12 text-blood/[0.05]" />
            <div>
              <label
                htmlFor="contact-name"
                className="block font-sans text-xs uppercase tracking-[0.2em] text-bone/60"
              >
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="Bruce Wayne"
                className="mt-2 w-full rounded-xl border border-steel bg-ink px-4 py-3 text-sm text-bone placeholder:text-bone/30 focus:border-blood focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block font-sans text-xs uppercase tracking-[0.2em] text-bone/60"
              >
                Your Email
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-2 w-full rounded-xl border border-steel bg-ink px-4 py-3 text-sm text-bone placeholder:text-bone/30 focus:border-blood focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block font-sans text-xs uppercase tracking-[0.2em] text-bone/60"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about your idea or project..."
                className="mt-2 w-full resize-none rounded-xl border border-steel bg-ink px-4 py-3 text-sm text-bone placeholder:text-bone/30 focus:border-blood focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full border border-blood/80 bg-blood/20 px-6 py-3 font-sans text-xs uppercase tracking-[0.25em] text-bone transition hover:bg-blood/35"
            >
              Send Message <Send size={14} aria-hidden="true" />
            </button>

            {formNotice ? (
              <p className="text-xs text-bone/60" role="status">
                {formNotice}
              </p>
            ) : null}
          </form>
        </div>
      </Section>

      <footer className="border-t border-steel px-6 py-10 text-center text-xs uppercase tracking-[0.3em] text-bone/40">
        <BatLogo className="mx-auto mb-3 h-3.5 w-auto text-blood/70" />
        Behind The Mask · {profile.name}
      </footer>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </main>
  );
}
