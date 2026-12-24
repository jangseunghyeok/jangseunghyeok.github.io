import { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronDown, Wrench } from 'lucide-react';
import type { DeepDiveItem } from '../types/portfolio';
import { SectionHeading } from './SectionHeading';
import { MOTION_EASE, Reveal } from './motion/Reveal';

interface DeepDiveProps {
  items: DeepDiveItem[];
}

function DeepDiveCard({
  item,
  defaultOpen,
  index,
}: {
  item: DeepDiveItem;
  defaultOpen: boolean;
  index: number;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <Reveal delay={index * 0.08} y={24}>
      <article
        id={item.id}
        className="print-break-avoid scroll-mt-24 rounded-2xl border border-slate-200/90 bg-white transition-colors hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/40 dark:hover:border-slate-700"
      >
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          className="flex w-full items-start justify-between gap-4 p-5 text-left"
        >
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                <Wrench className="h-3 w-3 text-blue-600 dark:text-blue-400" />
                {item.category}
              </span>
              <span className="text-xs text-slate-400">· {item.projectName}</span>
            </div>
            <h3 className="mt-2 text-base font-bold text-slate-900 sm:text-lg dark:text-white">
              {item.title}
            </h3>
          </div>
          <motion.span
            animate={{ rotate: open ? 180 : 0 }}
            transition={{ duration: 0.28, ease: MOTION_EASE }}
            className="no-print mt-1 inline-flex shrink-0 text-slate-400"
          >
            <ChevronDown className="h-5 w-5" />
          </motion.span>
        </button>

        <motion.div
          initial={false}
          animate={{
            height: open ? 'auto' : 0,
            opacity: open ? 1 : 0,
          }}
          transition={{ duration: 0.34, ease: MOTION_EASE }}
          className="print-expand overflow-hidden"
        >
          <div className="border-t border-slate-100 px-5 pb-5 pt-4 dark:border-slate-800">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl bg-slate-50/90 p-3.5 dark:bg-slate-800/50">
                <p className="text-[11px] font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                  01. Problem (문제 상황)
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {item.problem}
                </p>
              </div>
              <div className="rounded-xl bg-slate-50/90 p-3.5 dark:bg-slate-800/50">
                <p className="text-[11px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                  02. Analysis (원인 분석)
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {item.analysis}
                </p>
              </div>
              <div className="rounded-xl bg-slate-50/90 p-3.5 dark:bg-slate-800/50">
                <p className="text-[11px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                  03. Solution (해결 방법)
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {item.solution}
                </p>
              </div>
              <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/60 p-3.5 dark:border-emerald-500/20 dark:bg-emerald-500/10">
                <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                  04. Result (결과 및 성과)
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                  {item.result}
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-slate-200/80 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:border-slate-700 dark:text-slate-400"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </article>
    </Reveal>
  );
}

export function DeepDive({ items }: DeepDiveProps) {
  return (
    <section
      id="deep-dive"
      className="border-b border-slate-200/80 py-14 sm:py-18 print:py-6 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <SectionHeading
          number="03"
          title="Technical Deep Dive"
          subtitle="실무에서 마주한 기술적 난제와 트러블슈팅 과정을 문제–원인–해결–결과 구조로 정리합니다."
        />

        <div className="space-y-4">
          {items.map((item, idx) => (
            <DeepDiveCard key={item.id} item={item} defaultOpen={idx === 0} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
