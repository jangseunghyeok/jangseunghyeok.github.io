import { motion } from 'motion/react';
import { ArrowUp, Github, Mail } from 'lucide-react';
import type { PortfolioData } from '../types/portfolio';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './motion/Reveal';

interface ContactFooterProps {
  profile: PortfolioData['profile'];
}

export function ContactFooter({ profile }: ContactFooterProps) {
  return (
    <footer id="contact" className="py-14 sm:py-18 print:py-6">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <SectionHeading
          number="05"
          title="Contact"
          subtitle="채용 문의 및 협업 제안은 아래 채널로 편하게 연락해 주세요."
        />

        <Reveal y={22}>
          <div className="print-break-avoid flex flex-col justify-between gap-6 rounded-2xl border border-slate-200/90 bg-slate-50/70 p-6 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-900/60">
            <div>
              <p className="text-base font-bold text-slate-900 dark:text-white">
                {profile.name} · {profile.role}
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {profile.email} · {profile.githubUrl}
              </p>
            </div>

            <div className="no-print flex flex-wrap gap-2">
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-700"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>이메일 보내기</span>
              </motion.a>
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </motion.a>
            </div>
          </div>
        </Reveal>

        <div className="no-print mt-10 flex items-center justify-between text-xs text-slate-400">
          <span>© {new Date().getFullYear()} {profile.name}. Built with React & Vite.</span>
          <motion.a
            whileHover={{ y: -2 }}
            href="#top"
            className="inline-flex items-center gap-1 font-medium text-slate-500 hover:text-slate-900 dark:hover:text-white"
          >
            <span>맨 위로</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </motion.a>
        </div>
      </div>
    </footer>
  );
}
