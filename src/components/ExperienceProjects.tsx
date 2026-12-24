import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Briefcase,
  Check,
  ChevronDown,
  ExternalLink,
  Link2,
  Sparkles,
} from 'lucide-react';
import type { CareerItem, ProjectItem } from '../types/portfolio';
import { SectionHeading } from './SectionHeading';
import { MOTION_EASE, Reveal } from './motion/Reveal';

interface ExperienceProjectsProps {
  careers: CareerItem[];
  projects: ProjectItem[];
}

function ProjectCard({ project, index }: { project: ProjectItem; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyAnchor = async () => {
    const url = `${window.location.origin}${window.location.pathname}#${project.id}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.hash = project.id;
    }
  };

  return (
    <Reveal delay={Math.min(index * 0.06, 0.24)} y={28}>
      <motion.article
        id={project.id}
        whileHover={{ y: -2 }}
        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
        className="print-break-avoid scroll-mt-24 rounded-2xl border border-slate-200/90 bg-white p-6 transition-shadow hover:border-slate-300 hover:shadow-md hover:shadow-slate-200/40 dark:border-slate-800 dark:bg-slate-900/40 dark:hover:border-slate-700 dark:hover:shadow-none print:p-4"
      >
        {/* 헤더 */}
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-blue-700 dark:bg-blue-500/15 dark:text-blue-300">
                {project.company}
              </span>
              <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                {project.period}
              </span>
              {project.team && (
                <span className="text-xs text-slate-400">· {project.team}</span>
              )}
            </div>
            <h3 className="mt-2 text-xl font-bold tracking-tight text-slate-900 dark:text-white">
              {project.title}
            </h3>
            <p className="mt-0.5 text-sm font-medium text-slate-500 dark:text-slate-400">
              {project.subtitle}
            </p>
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            onClick={handleCopyAnchor}
            className="no-print inline-flex shrink-0 items-center gap-1 self-start rounded-lg border border-slate-200 px-2.5 py-1 text-[11px] font-medium text-slate-500 transition hover:border-blue-300 hover:text-blue-600 dark:border-slate-700 dark:text-slate-400 dark:hover:border-blue-500/50 dark:hover:text-blue-300"
            title="이 프로젝트 바로가기 링크 복사"
          >
            {copied ? (
              <>
                <Check className="h-3 w-3 text-emerald-600" />
                <span className="text-emerald-600 dark:text-emerald-400">링크 복사됨</span>
              </>
            ) : (
              <>
                <Link2 className="h-3 w-3" />
                <span>#{project.id}</span>
              </>
            )}
          </motion.button>
        </div>

        {/* 역할 및 요약 */}
        <div className="mt-4 rounded-xl bg-slate-50/90 px-4 py-3 text-xs leading-relaxed text-slate-700 dark:bg-slate-800/50 dark:text-slate-300">
          <p className="font-semibold text-slate-900 dark:text-slate-100">
            담당 역할 : <span className="font-normal">{project.role}</span>
          </p>
          <p className="mt-1.5">{project.summary}</p>
        </div>

        {/* 기술 스택 */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-slate-200/80 bg-white px-2.5 py-0.5 text-[11px] font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* 핵심 기여 */}
        <div className="mt-5">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Key Highlights
          </h4>
          <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-blue-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* 성과 영역 */}
        {project.impact && project.impact.length > 0 && (
          <div className="mt-4 rounded-xl border border-blue-100 bg-blue-50/50 px-4 py-3 dark:border-blue-500/20 dark:bg-blue-500/5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-blue-700 dark:text-blue-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>주요 성과 · 임팩트</span>
            </div>
            <ul className="mt-1.5 space-y-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              {project.impact.map((line) => (
                <li key={line}>• {line}</li>
              ))}
            </ul>
          </div>
        )}

        {/* 부드러운 아코디언 상세 펼침 영역 (인쇄 시 자동 전체 펼침) */}
        {project.details.length > 0 && (
          <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              className="no-print inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 transition hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400"
            >
              <motion.span
                animate={{ rotate: expanded ? 180 : 0 }}
                transition={{ duration: 0.25, ease: MOTION_EASE }}
                className="inline-flex"
              >
                <ChevronDown className="h-4 w-4" />
              </motion.span>
              <span>{expanded ? '상세 구현 내용 접기' : '상세 구현 내용 펼쳐보기'}</span>
            </button>

            <motion.div
              initial={false}
              animate={{
                height: expanded ? 'auto' : 0,
                opacity: expanded ? 1 : 0,
              }}
              transition={{ duration: 0.32, ease: MOTION_EASE }}
              className="print-expand overflow-hidden"
            >
              <div className="space-y-4 pt-4">
                {project.details.map((section) => (
                  <div key={section.heading}>
                    <h5 className="text-xs font-bold text-slate-900 dark:text-slate-100">
                      {section.heading}
                    </h5>
                    <ul className="mt-1.5 space-y-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {section.items.map((detail) => (
                        <li key={detail} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-slate-400" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        )}

        {project.links && project.links.length > 0 && (
          <div className="no-print mt-4 flex flex-wrap gap-3">
            {project.links.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:underline dark:text-blue-400"
              >
                <span>{link.label}</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            ))}
          </div>
        )}
      </motion.article>
    </Reveal>
  );
}

export function ExperienceProjects({ careers, projects }: ExperienceProjectsProps) {
  const projectMap = new Map(projects.map((p) => [p.id, p]));

  return (
    <section
      id="projects"
      className="border-b border-slate-200/80 py-14 sm:py-18 print:py-6 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <SectionHeading
          number="02"
          title="Career & Projects"
          subtitle="소속별 주요 경력과 대표 프로젝트 상세 내용입니다."
        />

        <div className="space-y-12 print:space-y-8">
          {careers.map((career) => {
            const linkedProjects = career.projectIds
              .map((id) => projectMap.get(id))
              .filter((p): p is ProjectItem => p !== undefined);

            return (
              <div key={`${career.company}-${career.period}`} className="space-y-5">
                {/* 회사 타임라인 헤더 */}
                <Reveal y={20}>
                  <div className="print-break-avoid flex flex-col justify-between gap-2 border-l-2 border-blue-600 pl-4 sm:flex-row sm:items-center dark:border-blue-400">
                    <div>
                      <div className="flex items-center gap-2">
                        <Briefcase className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                          {career.company}
                        </h3>
                      </div>
                      <p className="mt-0.5 text-sm font-medium text-slate-600 dark:text-slate-300">
                        {career.role}
                      </p>
                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                        {career.summary}
                      </p>
                    </div>
                    <span className="shrink-0 font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">
                      {career.period}
                    </span>
                  </div>
                </Reveal>

                {/* 소속 프로젝트 카드 리스트 */}
                <div className="space-y-5">
                  {linkedProjects.map((project, idx) => (
                    <ProjectCard key={project.id} project={project} index={idx} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
