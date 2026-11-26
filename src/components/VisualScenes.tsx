import { motion } from 'motion/react';
import {
  Activity,
  BarChart3,
  BookOpen,
  Code2,
  Cpu,
  Database,
  Eye,
  FileText,
  GitBranch,
  GraduationCap,
  Layers,
  ShieldAlert,
  SunMedium,
  Terminal,
  Users,
} from 'lucide-react';
import type { BentoSkill, ProjectItem } from '../data/portfolio';

export function HeroWorkstationScene() {
  return (
    <div className="relative w-full h-full min-h-[340px] sm:min-h-[390px] flex flex-col items-center justify-center p-2 sm:p-4">
      {/* Ambient looping background glow */}
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.18, 1], opacity: [0.3, 0.55, 0.3] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-8 -right-8 h-64 w-64 rounded-full bg-cyan-500/20 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1.1, 0.95, 1.1], opacity: [0.25, 0.5, 0.25] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -bottom-8 -left-8 h-64 w-64 rounded-full bg-blue-600/20 blur-3xl"
      />

      {/* Looping developer monitor + floating AI pipeline elements */}
      <div className="relative z-10 w-full max-w-md flex flex-col items-center">
        {/* Top looping pipeline orbit badges */}
        <div className="mb-4 flex w-full items-center justify-between px-2">
          {[
            { label: 'Python', delay: 0 },
            { label: 'ML Model', delay: 0.4 },
            { label: 'Analytics', delay: 0.8 },
          ].map((node) => (
            <motion.div
              key={node.label}
              animate={{ y: [0, -6, 0], opacity: [0.75, 1, 0.75] }}
              transition={{
                duration: 2.8,
                delay: node.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="rounded-lg border border-cyan-500/35 bg-[#081734]/90 px-3 py-1.5 font-mono text-xs font-medium text-cyan-300 shadow-md"
            >
              {node.label}
            </motion.div>
          ))}
        </div>

        {/* Animated laptop screen */}
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="w-full rounded-xl border-2 border-cyan-400/50 bg-[#020817] p-4 shadow-[0_0_30px_rgba(34,211,238,0.12)]"
        >
          <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-cyan-400" />
            </div>
            <span className="font-mono text-[11px] text-slate-400">&lt;AI_Pipeline /&gt;</span>
          </div>

          {/* Continuously looping animated code bars + signal wave */}
          <div className="mt-4 grid grid-cols-12 gap-3 items-center">
            <div className="col-span-6 space-y-2.5">
              {[
                { w: '88%', color: 'bg-cyan-400/80', delay: 0 },
                { w: '65%', color: 'bg-blue-400/75', delay: 0.25 },
                { w: '94%', color: 'bg-slate-500/70', delay: 0.5 },
                { w: '72%', color: 'bg-cyan-300/75', delay: 0.75 },
                { w: '56%', color: 'bg-amber-400/80', delay: 1.0 },
              ].map((line, i) => (
                <div key={i} className="h-2 w-full rounded-full bg-slate-800/90 overflow-hidden">
                  <motion.div
                    className={`h-full rounded-full ${line.color}`}
                    animate={{ width: ['20%', line.w, '20%'] }}
                    transition={{
                      duration: 3.4,
                      delay: line.delay,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />
                </div>
              ))}
            </div>

            <div className="col-span-6 rounded-lg border border-slate-800 bg-[#051026] p-3">
              <svg viewBox="0 0 140 72" className="w-full h-16" aria-hidden="true">
                <defs>
                  <linearGradient id="loopWaveGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#22d3ee" />
                  </linearGradient>
                </defs>
                <line x1="0" y1="20" x2="140" y2="20" stroke="#1e293b" strokeWidth="1" />
                <line x1="0" y1="46" x2="140" y2="46" stroke="#1e293b" strokeWidth="1" />
                <motion.path
                  d="M4 56 C 26 52, 40 24, 62 32 C 84 40, 96 14, 118 20 C 128 22, 134 14, 138 12"
                  fill="none"
                  stroke="url(#loopWaveGrad)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  animate={{ pathLength: [0.15, 1, 0.15], opacity: [0.6, 1, 0.6] }}
                  transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
                />
                <motion.circle
                  cx="118"
                  cy="20"
                  r="4"
                  fill="#22d3ee"
                  animate={{ scale: [0.8, 1.5, 0.8], opacity: [0.6, 1, 0.6] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                />
              </svg>
            </div>
          </div>
        </motion.div>

        {/* Laptop base */}
        <div className="h-3 w-4/5 rounded-b-xl bg-gradient-to-r from-slate-700 via-cyan-500/40 to-slate-700" />
        <div className="h-1.5 w-24 rounded-b-md bg-slate-600" />
      </div>
    </div>
  );
}

export function EducationScene() {
  return (
    <div className="relative w-full min-h-[320px] sm:min-h-[360px] rounded-xl border border-slate-300 dark:border-slate-700 bg-gradient-to-br from-[#07142b] via-[#050d20] to-[#00040f] p-6 sm:p-8 shadow-xl overflow-hidden flex flex-col justify-between">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -left-16 h-56 w-56 rounded-full bg-amber-500/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 -right-16 h-56 w-56 rounded-full bg-cyan-500/15 blur-3xl"
      />

      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/40 bg-cyan-500/10 text-cyan-300">
            <GraduationCap className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <p className="font-mono text-xs text-cyan-400">Academic Track</p>
            <p className="font-display text-sm font-semibold text-white">
              B.Tech · AI &amp; Data Science
            </p>
          </div>
        </div>
        <span className="font-mono text-xs font-semibold text-amber-400 tabular-nums">
          CGPA 8.10
        </span>
      </div>

      <div className="relative z-10 my-6 grid grid-cols-2 gap-3">
        {[
          { label: 'Machine Learning', sub: 'Supervised & Ensembles', delay: 0 },
          { label: 'Deep Learning', sub: 'PyTorch & Keras', delay: 0.1 },
          { label: 'Data Engineering', sub: 'SQL & Relational Design', delay: 0.2 },
          { label: 'Visual Analytics', sub: 'Power BI & Grafana', delay: 0.3 },
        ].map((node) => (
          <motion.div
            key={node.label}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: node.delay }}
            className="rounded-lg border border-slate-700/80 bg-[#0b1936]/75 p-3.5"
          >
            <p className="text-xs font-semibold text-cyan-300">{node.label}</p>
            <p className="mt-1 text-[11px] text-slate-300">{node.sub}</p>
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-slate-700/70 pt-3.5 text-xs text-slate-300">
        <span className="inline-flex items-center gap-1.5">
          <BookOpen className="h-4 w-4 text-amber-400" aria-hidden="true" />
          <span>3 NPTEL Certifications · HackerRank SQL</span>
        </span>
        <span className="font-mono text-cyan-400 tabular-nums">2023 – 2027</span>
      </div>
    </div>
  );
}

export function BentoSkillIcon({
  iconKey,
  className,
}: {
  iconKey: BentoSkill['iconKey'];
  className?: string;
}) {
  switch (iconKey) {
    case 'python':
      return <Code2 className={className} aria-hidden="true" />;
    case 'sql':
      return <Database className={className} aria-hidden="true" />;
    case 'pytorch':
      return <Cpu className={className} aria-hidden="true" />;
    case 'sklearn':
      return <Activity className={className} aria-hidden="true" />;
    case 'java':
      return <Terminal className={className} aria-hidden="true" />;
    case 'pandas':
      return <Layers className={className} aria-hidden="true" />;
    case 'viz':
      return <BarChart3 className={className} aria-hidden="true" />;
    case 'vision':
      return <Eye className={className} aria-hidden="true" />;
    case 'git':
      return <GitBranch className={className} aria-hidden="true" />;
  }
}

export function SkillOrbGraphic({ skillKey, name }: { skillKey: string; name: string }) {
  const sizeClass = 'h-10 w-10 sm:h-11 sm:w-11';

  switch (skillKey) {
    case 'python':
      return (
        <svg viewBox="0 0 48 48" className={sizeClass} aria-label={name} role="img">
          <path
            d="M23.7 6C14.7 6 15.3 9.9 15.3 9.9l.01 4.1h8.6v1.2H11.9S6 14.5 6 23.6c0 9.1 5.1 8.8 5.1 8.8h3.1v-4.2s-.17-5.1 5-5.1h8.6s4.8.08 4.8-4.7v-7.9S33.3 6 23.7 6zm-4.7 2.6a1.6 1.6 0 1 1 0 3.2 1.6 1.6 0 0 1 0-3.2z"
            fill="#3776AB"
          />
          <path
            d="M24.3 42c9 0 8.4-3.9 8.4-3.9l-.01-4.1h-8.6v-1.2h12s5.9.7 5.9-8.4c0-9.1-5.1-8.8-5.1-8.8h-3.1v4.2s.17 5.1-5 5.1h-8.6s-4.8-.08-4.8 4.7v7.9S14.7 42 24.3 42zm4.7-2.6a1.6 1.6 0 1 1 0-3.2 1.6 1.6 0 0 1 0 3.2z"
            fill="#FFD43B"
          />
        </svg>
      );

    case 'java':
      return (
        <svg viewBox="0 0 48 48" className={sizeClass} aria-label={name} role="img">
          <path
            d="M21 6c2.5 3-2.5 5.2-1 8.2 1 2 3 3 1 5.8M27 8c1.8 2.4-2 4.3-.8 6.8.8 1.6 2.5 2.4.8 4.7"
            fill="none"
            stroke="#EA2D2E"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
          <path
            d="M14 23h17v8.5c0 4.4-3.8 7.5-8.5 7.5S14 35.9 14 31.5V23z"
            fill="#5382A1"
          />
          <path
            d="M31 24.5h3a3.5 3.5 0 0 1 0 7h-3"
            fill="none"
            stroke="#5382A1"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <ellipse cx="22.5" cy="41.5" rx="12" ry="2.2" fill="#EA2D2E" opacity="0.9" />
        </svg>
      );

    case 'sql':
      return (
        <svg viewBox="0 0 48 48" className={sizeClass} aria-label={name} role="img">
          <ellipse cx="24" cy="12" rx="14" ry="5" fill="#22D3EE" />
          <path
            d="M10 12v8c0 2.8 6.3 5 14 5s14-2.2 14-5v-8c0 2.8-6.3 5-14 5s-14-2.2-14-5z"
            fill="#0284C7"
          />
          <path
            d="M10 21v8c0 2.8 6.3 5 14 5s14-2.2 14-5v-8c0 2.8-6.3 5-14 5s-14-2.2-14-5z"
            fill="#0369A1"
          />
          <path
            d="M10 30v7c0 2.8 6.3 5 14 5s14-2.2 14-5v-7c0 2.8-6.3 5-14 5s-14-2.2-14-5z"
            fill="#0EA5E9"
          />
        </svg>
      );

    case 'numpy':
      return (
        <svg viewBox="0 0 48 48" className={sizeClass} aria-label={name} role="img">
          <polygon points="24,6 40,14.5 24,23 8,14.5" fill="#4DABCF" />
          <polygon points="8,16.5 23,24.5 23,42 8,33.5" fill="#4D77CF" />
          <polygon points="40,16.5 25,24.5 25,42 40,33.5" fill="#2563EB" />
          <path
            d="M12.5 31V22.5l6.5 9.5v-8.5"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'pandas':
      return (
        <svg viewBox="0 0 48 48" className={sizeClass} aria-label={name} role="img">
          <rect x="13" y="8" width="4.5" height="12" rx="1" fill="#150458" className="dark:fill-slate-100" />
          <rect x="13" y="28" width="4.5" height="12" rx="1" fill="#150458" className="dark:fill-slate-100" />
          <rect x="13" y="22" width="4.5" height="4" rx="1" fill="#FFCA00" />
          <rect x="21.5" y="13" width="4.5" height="27" rx="1" fill="#150458" className="dark:fill-cyan-400" />
          <rect x="30" y="8" width="4.5" height="12" rx="1" fill="#E70488" />
          <rect x="30" y="22" width="4.5" height="18" rx="1" fill="#150458" className="dark:fill-slate-100" />
        </svg>
      );

    case 'matplotlib':
      return (
        <svg viewBox="0 0 48 48" className={sizeClass} aria-label={name} role="img">
          <circle cx="24" cy="24" r="17" fill="#11557C" opacity="0.2" stroke="#11557C" strokeWidth="2" className="dark:stroke-cyan-400" />
          <circle cx="24" cy="24" r="11" fill="none" stroke="#11557C" strokeWidth="1.3" strokeDasharray="2 2" className="dark:stroke-cyan-300" />
          <path d="M24 24 L24 9 A15 15 0 0 1 37 17 Z" fill="#F97316" />
          <path d="M24 24 L37 31 A15 15 0 0 1 21 38 Z" fill="#10B981" />
          <path d="M24 24 L11 28 A15 15 0 0 1 18 11 Z" fill="#3B82F6" />
          <circle cx="24" cy="24" r="2.5" fill="#FFFFFF" />
        </svg>
      );

    case 'scipy':
      return (
        <svg viewBox="0 0 48 48" className={sizeClass} aria-label={name} role="img">
          <circle cx="24" cy="24" r="17" fill="#0054A6" />
          <path
            d="M11 31 C 16 34, 21 28, 22 23 C 23 18, 28 14, 34 16 C 36 16.5, 37 18, 37 18"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <polygon points="34,12 40,18 33,20" fill="#22D3EE" />
        </svg>
      );

    case 'seaborn':
      return (
        <svg viewBox="0 0 48 48" className={sizeClass} aria-label={name} role="img">
          <circle cx="24" cy="24" r="17" fill="#3B82F6" opacity="0.16" />
          <path
            d="M8 31 C 14 23, 20 35, 27 25 C 32 18, 36 22, 40 17 L 40 35 L 8 35 Z"
            fill="#0EA5E9"
            opacity="0.7"
          />
          <path
            d="M8 26 C 14 16, 22 29, 29 19 C 33 13, 37 17, 40 13"
            fill="none"
            stroke="#22D3EE"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="20" cy="21" r="2.2" fill="#F59E0B" />
          <circle cx="29" cy="19" r="2.2" fill="#F59E0B" />
        </svg>
      );

    case 'sklearn':
      return (
        <svg viewBox="0 0 48 48" className={sizeClass} aria-label={name} role="img">
          <ellipse cx="20" cy="26" rx="12" ry="9" fill="#F89939" opacity="0.9" />
          <ellipse cx="30" cy="21" rx="10" ry="7.5" fill="#3499CD" opacity="0.88" />
          <circle cx="17" cy="26" r="2.5" fill="#FFFFFF" />
          <circle cx="31" cy="21" r="2" fill="#FFFFFF" />
        </svg>
      );

    case 'pytorch':
      return (
        <svg viewBox="0 0 48 48" className={sizeClass} aria-label={name} role="img">
          <path
            d="M32.4 15.6 A13 13 0 1 1 15 16.2 L24 7.2 L27 10.2 L18.2 19 A8.8 8.8 0 1 0 29.4 18.6 Z"
            fill="#EE4C2C"
          />
          <circle cx="31.5" cy="11.5" r="2.6" fill="#EE4C2C" />
        </svg>
      );

    case 'powerbi':
      return (
        <svg viewBox="0 0 48 48" className={sizeClass} aria-label={name} role="img">
          <rect x="27" y="8" width="9" height="32" rx="2" fill="#E6AD10" />
          <rect x="19" y="16" width="9" height="24" rx="2" fill="#F2C811" />
          <rect x="11" y="24" width="9" height="16" rx="2" fill="#FCE100" />
        </svg>
      );

    case 'grafana':
      return (
        <svg viewBox="0 0 48 48" className={sizeClass} aria-label={name} role="img">
          <circle cx="24" cy="25" r="13" fill="none" stroke="#F46800" strokeWidth="3.5" strokeDasharray="6 3" />
          <circle cx="24" cy="25" r="8" fill="#F99300" />
          <path
            d="M24 9 L26.5 14 L21.5 14 Z M37 15 L33.5 19.5 L30.5 16 Z M11 15 L14.5 19.5 L17.5 16 Z"
            fill="#F46800"
          />
          <circle cx="24" cy="25" r="3.5" fill="#FFF7ED" />
        </svg>
      );

    case 'tableau':
      return (
        <svg viewBox="0 0 48 48" className={sizeClass} aria-label={name} role="img">
          {/* Center cross */}
          <path d="M24 14v20M14 24h20" stroke="#E97627" strokeWidth="3" strokeLinecap="round" />
          {/* Top & Bottom */}
          <path d="M24 6v7M20.5 9.5h7" stroke="#5C6B73" strokeWidth="2.2" strokeLinecap="round" className="dark:stroke-slate-300" />
          <path d="M24 35v7M20.5 38.5h7" stroke="#1F77B4" strokeWidth="2.2" strokeLinecap="round" />
          {/* Left & Right */}
          <path d="M9.5 20.5v7M6 24h7" stroke="#2CA02C" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M38.5 20.5v7M35 24h7" stroke="#59A14F" strokeWidth="2.2" strokeLinecap="round" />
          {/* Corner crosses */}
          <path d="M14.5 11.5v6M11.5 14.5h6" stroke="#4E79A7" strokeWidth="2" strokeLinecap="round" />
          <path d="M33.5 11.5v6M30.5 14.5h6" stroke="#F28E2B" strokeWidth="2" strokeLinecap="round" />
          <path d="M14.5 30.5v6M11.5 33.5h6" stroke="#E15759" strokeWidth="2" strokeLinecap="round" />
          <path d="M33.5 30.5v6M30.5 33.5h6" stroke="#76B7B2" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'git':
      return (
        <svg viewBox="0 0 48 48" className={sizeClass} aria-label={name} role="img">
          <rect
            x="11"
            y="11"
            width="26"
            height="26"
            rx="4"
            transform="rotate(45 24 24)"
            fill="#F05032"
          />
          <path
            d="M19.5 15 L29 24.5 M24 19.5 L24 31"
            stroke="#FFFFFF"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <circle cx="24" cy="19.5" r="2.7" fill="#FFFFFF" />
          <circle cx="24" cy="31" r="2.7" fill="#FFFFFF" />
          <circle cx="29.5" cy="24.5" r="2.7" fill="#FFFFFF" />
        </svg>
      );

    case 'github':
      return (
        <svg viewBox="0 0 24 24" className={`${sizeClass} text-[#181717] dark:text-white`} fill="currentColor" aria-label={name} role="img">
          <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
        </svg>
      );

    case 'vscode':
      return (
        <svg viewBox="0 0 48 48" className={sizeClass} aria-label={name} role="img">
          <path
            d="M34.5 7.5 L40 10.2 V37.8 L34.5 40.5 L19 26.8 L11.5 32.5 L8 30.7 V17.3 L11.5 15.5 L19 21.2 Z"
            fill="#007ACC"
          />
          <polygon points="34.5,14 23.5,24 34.5,34" fill="#0B1936" opacity="0.85" />
          <path
            d="M34.5 7.5 L40 10.2 V37.8 L34.5 40.5 V7.5 Z"
            fill="#1F9CF0"
          />
        </svg>
      );

    default:
      return <Code2 className="h-8 w-8 text-cyan-400" aria-hidden="true" />;
  }
}

export function ProjectEmblem({ emblem }: { emblem: ProjectItem['emblem'] }) {
  const common = 'h-10 w-10 text-blue-600 dark:text-cyan-400';
  switch (emblem) {
    case 'solar':
      return <SunMedium className={common} aria-hidden="true" />;
    case 'workforce':
      return <Users className={common} aria-hidden="true" />;
    case 'vision':
      return <Eye className={common} aria-hidden="true" />;
    case 'wordcraft':
      return <FileText className={common} aria-hidden="true" />;
    case 'crashcast':
      return <ShieldAlert className={common} aria-hidden="true" />;
    case 'geoscience':
      return <Activity className={common} aria-hidden="true" />;
  }
}
