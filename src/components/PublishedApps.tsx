import { motion } from 'motion/react';
import { ArrowDownRight, ExternalLink, Smartphone } from 'lucide-react';
import type { PublishedApp } from '../types/portfolio';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './motion/Reveal';

interface PublishedAppsProps {
  apps: PublishedApp[];
}

export function PublishedApps({ apps }: PublishedAppsProps) {
  return (
    <section
      id="apps"
      className="border-b border-slate-200/80 py-14 sm:py-18 print:py-6 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <SectionHeading
          number="01"
          title="Published Apps"
          subtitle="직접 구축·배포 및 운영한 iOS · Android 모바일 애플리케이션입니다."
        />

        <div className="grid gap-4 md:grid-cols-3">
          {apps.map((app, idx) => (
            <Reveal key={app.id} delay={idx * 0.09} y={28}>
              <motion.article
                whileHover={{ y: -5 }}
                transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                className="group print-break-avoid flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 transition-shadow hover:border-blue-300/80 hover:shadow-lg hover:shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-900/40 dark:hover:border-blue-500/40 dark:hover:shadow-none"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${app.iconBgClass} text-sm font-bold text-white shadow-xs transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3`}
                    >
                      {app.iconText}
                    </div>
                    <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      {app.status}
                    </span>
                  </div>

                  <div className="mt-4">
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-blue-600 dark:text-blue-400">
                      {app.category}
                    </p>
                    <h3 className="mt-0.5 text-lg font-bold text-slate-900 dark:text-white">
                      {app.name}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {app.summary}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {app.platforms.map((platform) => (
                      <span
                        key={platform}
                        className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                      >
                        <Smartphone className="h-3 w-3 text-slate-400" />
                        {platform}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="no-print mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3.5 dark:border-slate-800">
                  <div className="flex items-center gap-2">
                    {app.appStoreUrl && (
                      <a
                        href={app.appStoreUrl}
                        target={app.appStoreUrl === '#' ? undefined : '_blank'}
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 transition hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
                      >
                        <span>App Store</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                    {app.playStoreUrl && (
                      <a
                        href={app.playStoreUrl}
                        target={app.playStoreUrl === '#' ? undefined : '_blank'}
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 transition hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
                      >
                        <span>Google Play</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>

                  {app.projectAnchorId && (
                    <a
                      href={`#${app.projectAnchorId}`}
                      className="inline-flex items-center gap-0.5 text-xs font-semibold text-blue-600 transition group-hover:translate-x-0.5 hover:underline dark:text-blue-400"
                    >
                      <span>상세 보기</span>
                      <ArrowDownRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
