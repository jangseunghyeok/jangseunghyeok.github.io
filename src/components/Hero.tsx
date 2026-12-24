import { motion } from 'motion/react';
import { Github, Globe, Mail, MapPin, Smartphone } from 'lucide-react';
import type { PortfolioData } from '../types/portfolio';
import { CountUp } from './motion/CountUp';
import { MOTION_EASE, Reveal } from './motion/Reveal';

interface HeroProps {
  profile: PortfolioData['profile'];
  metrics: PortfolioData['metrics'];
  approaches: PortfolioData['approaches'];
}

export function Hero({ profile, metrics, approaches }: HeroProps) {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-b border-slate-200/80 py-14 sm:py-20 print:py-6 dark:border-slate-800/80"
    >
      {/* 은은한 배경 글로우 (인쇄 시 숨김) */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: MOTION_EASE }}
        className="no-print pointer-events-none absolute -top-24 left-1/2 -z-10 h-72 w-[38rem] -translate-x-1/2 rounded-full bg-gradient-to-tr from-blue-500/10 via-indigo-400/10 to-cyan-400/10 blur-3xl dark:from-blue-500/15 dark:via-indigo-500/10 dark:to-cyan-500/10"
      />

      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: MOTION_EASE }}
          className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-blue-50/70 px-3 py-1 text-xs font-semibold text-blue-700 dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-300"
        >
          <Smartphone className="h-3.5 w-3.5" />
          <span>{profile.role}</span>
        </motion.div>

        <div className="mt-5 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-3xl">
            {/* 마스크 라인 리빌 */}
            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.08, ease: MOTION_EASE }}
                className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl dark:text-white"
              >
                {profile.name}
                <span className="ml-3 text-lg font-medium text-slate-400 sm:text-2xl">
                  {profile.englishName}
                </span>
              </motion.h1>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.18, ease: MOTION_EASE }}
              className="mt-4 text-lg font-semibold leading-snug text-slate-800 sm:text-xl dark:text-slate-200"
            >
              {profile.headline}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.26, ease: MOTION_EASE }}
              className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-[15px] dark:text-slate-400"
            >
              {profile.bio}
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.3, ease: MOTION_EASE }}
            className="flex flex-wrap gap-2 md:flex-col md:items-end"
          >
            <motion.a
              whileHover={{ x: -2 }}
              whileTap={{ scale: 0.97 }}
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition hover:border-blue-300 hover:text-blue-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-blue-500/50 dark:hover:text-blue-300"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>{profile.email}</span>
            </motion.a>
            <motion.a
              whileHover={{ x: -2 }}
              whileTap={{ scale: 0.97 }}
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition hover:border-blue-300 hover:text-blue-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-blue-500/50 dark:hover:text-blue-300"
            >
              <Github className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </motion.a>
            {profile.blogUrl && (
              <motion.a
                whileHover={{ x: -2 }}
                whileTap={{ scale: 0.97 }}
                href={profile.blogUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition hover:border-blue-300 hover:text-blue-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-blue-500/50 dark:hover:text-blue-300"
              >
                <Globe className="h-3.5 w-3.5" />
                <span>Blog</span>
              </motion.a>
            )}
            <div className="inline-flex items-center gap-1.5 px-1 text-xs text-slate-400">
              <MapPin className="h-3.5 w-3.5" />
              <span>{profile.location}</span>
              <span>·</span>
              <span>Updated {profile.resumeUpdatedAt}</span>
            </div>
          </motion.div>
        </div>

        {/* 핵심 지표 + 숫자 카운트업 */}
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 print:mt-6">
          {metrics.map((metric, idx) => (
            <Reveal key={metric.label} delay={0.12 + idx * 0.07} y={20}>
              <motion.div
                whileHover={{ y: -3 }}
                transition={{ type: 'spring', stiffness: 340, damping: 24 }}
                className="print-break-avoid h-full rounded-xl border border-slate-200/90 bg-slate-50/70 px-4 py-3.5 transition-colors hover:border-blue-200 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-blue-500/30"
              >
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {metric.label}
                </p>
                <p className="mt-1 text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                  {typeof metric.countTo === 'number' ? (
                    <CountUp to={metric.countTo} suffix={metric.suffix} />
                  ) : (
                    metric.value
                  )}
                </p>
                {metric.sublabel && (
                  <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                    {metric.sublabel}
                  </p>
                )}
              </motion.div>
            </Reveal>
          ))}
        </div>

        {/* 개발 접근 방식 / 강점 */}
        <div className="mt-8 grid gap-4 md:grid-cols-3 print:mt-6">
          {approaches.map((item, idx) => (
            <Reveal key={item.title} delay={0.08 * idx} y={24}>
              <motion.article
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                className="print-break-avoid h-full rounded-xl border border-slate-200/90 bg-white p-5 transition-shadow hover:border-blue-200 hover:shadow-md hover:shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-900/40 dark:hover:border-blue-500/30 dark:hover:shadow-none"
              >
                <span className="font-mono text-[11px] font-semibold text-blue-600 dark:text-blue-400">
                  0{idx + 1}
                </span>
                <h3 className="mt-1.5 text-base font-bold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
