import { motion } from 'motion/react';
import type { SkillCategory } from '../types/portfolio';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './motion/Reveal';

interface SkillsProps {
  skills: SkillCategory[];
}

export function Skills({ skills }: SkillsProps) {
  return (
    <section
      id="skills"
      className="border-b border-slate-200/80 py-14 sm:py-18 print:py-6 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <SectionHeading
          number="04"
          title="Skills & Tools"
          subtitle="모바일 앱 개발 및 운영에 활용해 온 주요 기술 스택입니다."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, idx) => (
            <Reveal key={group.category} delay={idx * 0.07} y={24}>
              <motion.div
                whileHover={{ y: -3 }}
                transition={{ type: 'spring', stiffness: 320, damping: 25 }}
                className="print-break-avoid h-full rounded-2xl border border-slate-200/90 bg-white p-5 transition-colors hover:border-blue-200 dark:border-slate-800 dark:bg-slate-900/40 dark:hover:border-blue-500/30"
              >
                <h3 className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                  {group.category}
                </h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <motion.span
                      key={skill}
                      whileHover={{ y: -2, scale: 1.03 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 22 }}
                      className="cursor-default rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-800 transition-colors hover:bg-blue-50 hover:text-blue-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-blue-500/20 dark:hover:text-blue-300"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
