import { motion } from 'motion/react';
import { MOTION_EASE } from './motion/Reveal';

interface SectionHeadingProps {
  number: string;
  title: string;
  subtitle?: string;
}

export function SectionHeading({ number, title, subtitle }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, ease: MOTION_EASE }}
      className="mb-8 print:mb-5"
    >
      <div className="flex items-center gap-2.5">
        <span className="font-mono text-xs font-semibold tracking-wider text-blue-600 dark:text-blue-400">
          {number}
        </span>
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.65, delay: 0.1, ease: MOTION_EASE }}
          className="h-px w-8 origin-left bg-blue-600/50 dark:bg-blue-400/50"
        />
      </div>
      <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-[1.7rem] dark:text-white">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
