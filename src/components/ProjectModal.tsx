import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Github, X } from 'lucide-react';
import BatLogo from './BatLogo';
import type { Project } from '../data/portfolio';

type Props = {
  project: Project | null;
  onClose: () => void;
};

export default function ProjectModal({ project, onClose }: Props) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/85 p-4 backdrop-blur-md md:p-8"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-steel bg-charcoal shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-4 top-4 z-10 rounded-full border border-steel bg-ink/80 p-2 text-bone/75 transition hover:border-blood hover:text-bone"
            >
              <X size={18} />
            </button>

            {project.image ? (
              <div className="relative aspect-video w-full overflow-hidden border-b border-steel bg-ink">
                <img
                  src={project.image}
                  alt={`${project.title} preview`}
                  className="h-full w-full object-cover opacity-90"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent" />
              </div>
            ) : null}

            <div className="relative overflow-hidden p-6 md:p-10">
              <BatLogo className="pointer-events-none absolute -right-6 -bottom-4 h-24 w-auto -rotate-12 text-blood/[0.05]" />
              <p className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-[0.3em] text-blood">
                <BatLogo className="h-3 w-auto text-blood/80" />
                {project.number} — {project.category}
              </p>
              <h3
                id="project-modal-title"
                className="mt-2 font-display text-4xl tracking-wide text-bone md:text-5xl"
              >
                {project.title}
              </h3>

              <p className="mt-4 text-base leading-relaxed text-bone/80 md:text-lg">
                {project.overview}
              </p>

              <div className="mt-8">
                <h4 className="font-sans text-xs uppercase tracking-[0.25em] text-bone/50">
                  Key Highlights
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-bone/75"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blood" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <h4 className="font-sans text-xs uppercase tracking-[0.25em] text-bone/50">
                  Technologies
                </h4>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-steel bg-ink/60 px-3.5 py-1 text-xs text-bone/80"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-steel pt-6">
                {project.github ? (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 border-b border-bone/30 pb-1 text-sm text-bone/85 transition hover:border-blood hover:text-bone"
                  >
                    <Github size={16} aria-hidden="true" /> View on GitHub
                  </a>
                ) : (
                  <span className="text-xs uppercase tracking-[0.2em] text-bone/45">
                    GitHub: Placeholder (coming soon)
                  </span>
                )}

                {project.demo ? (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 border-b border-bone/30 pb-1 text-sm text-bone/85 transition hover:border-blood hover:text-bone"
                  >
                    <ExternalLink size={16} aria-hidden="true" /> Live Demo
                  </a>
                ) : (
                  <span className="text-xs uppercase tracking-[0.2em] text-bone/45">
                    Live Demo: Placeholder
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
