import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import BatLogo from './BatLogo';

type Props = {
  id: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
};

/** Shared layout for every portfolio section: fades up once when it enters view. */
export default function Section({ id, eyebrow, title, children }: Props) {
  const reduce = useReducedMotion();
  return (
    <motion.section
      id={id}
      aria-labelledby={`${id}-title`}
      initial={reduce ? false : { opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.9, ease: 'easeOut' }}
      className="mx-auto max-w-6xl px-6 py-24 md:py-32"
    >
      <p className="flex items-center gap-2.5 font-sans text-xs uppercase tracking-[0.3em] text-blood">
        <BatLogo className="h-2.5 w-auto text-blood/85" />
        <span>{eyebrow}</span>
      </p>
      <h2 id={`${id}-title`} className="mt-3 font-display text-5xl tracking-wide text-bone md:text-7xl">
        {title}
      </h2>
      <div className="mt-12">{children}</div>
    </motion.section>
  );
}
