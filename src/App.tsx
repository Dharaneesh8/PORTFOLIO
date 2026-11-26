import { FormEvent, useCallback, useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  Award,
  Check,
  Code2,
  Copy,
  ExternalLink,
  FileDown,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  User,
} from 'lucide-react';
import {
  BENTO_SKILLS,
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
  SKILL_ORBS,
  type ProjectItem,
  type SkillCategory,
} from './data/portfolio';
import { Navbar } from './components/Navbar';
import { CursorFlowCard, ScrollReveal } from './components/ScrollFlow';
import {
  BentoSkillIcon,
  HeroWorkstationScene,
  ProjectEmblem,
  SkillOrbGraphic,
} from './components/VisualScenes';
import { ProjectModal } from './components/ProjectModal';

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem('pf-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    }
    return 'dark';
  });
  const [activeSection, setActiveSection] = useState<string>('about');
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [photoError, setPhotoError] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number; visible: boolean }>({
    x: 0,
    y: 0,
    visible: false,
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('pf-theme', theme);
  }, [theme]);

  useEffect(() => {
    const sectionIds = [
      'about',
      'aboutme',
      'skills',
      'experience',
      'projects',
      'education',
      'certifications',
      'contact',
    ];
    const handleScroll = () => {
      const scrollPos = window.scrollY + 180;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPos) {
          const current = sectionIds[i];
          if (current === 'skills') setActiveSection('aboutme');
          else if (current === 'education' || current === 'certifications')
            setActiveSection('projects');
          else setActiveSection(current);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigateTo = useCallback((id: string) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (!el) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const top = Math.max(0, el.offsetTop - 72);
    window.scrollTo({
      top,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  }, []);

  const filteredOrbs = useMemo(() => {
    if (selectedCategory === 'All') return SKILL_ORBS;
    return SKILL_ORBS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleContactSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      return;
    }
    setFormSubmitted(true);
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`,
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div
      onMouseMove={(e) =>
        setCursorPos({ x: e.clientX, y: e.clientY, visible: true })
      }
      onMouseLeave={() => setCursorPos((prev) => ({ ...prev, visible: false }))}
      className="relative min-h-screen bg-[#e8ecf2] text-[#00040f] dark:bg-[#00040f] dark:text-slate-100 transition-colors duration-300 overflow-x-clip"
    >
      {/* Flowing ambient cursor spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300"
        style={{
          opacity: cursorPos.visible ? 1 : 0,
          background:
            theme === 'dark'
              ? `radial-gradient(460px circle at ${cursorPos.x}px ${cursorPos.y}px, rgba(34, 211, 238, 0.08), transparent 70%)`
              : `radial-gradient(460px circle at ${cursorPos.x}px ${cursorPos.y}px, rgba(37, 99, 235, 0.07), transparent 70%)`,
        }}
      />

      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        activeSection={activeSection}
        onNavigate={navigateTo}
      />

      <main className="relative z-10">
        {/* 1. HERO SECTION */}
        <section
          id="about"
          className="mx-auto flex min-h-[calc(100vh-76px)] max-w-6xl items-center px-6 py-12 sm:py-16"
        >
          <div className="grid w-full grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 flex flex-col justify-center"
            >
              <p className="text-sm font-medium text-blue-600 dark:text-cyan-400 mb-3">
                {PROFILE.location}
              </p>

              <h1 className="font-display font-semibold tracking-tight text-[#00040f] dark:text-white leading-[1.12] text-4xl sm:text-5xl lg:text-[56px]">
                Hi, there! <br />
                I am{' '}
                <span className="block mt-1 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-cyan-400 dark:to-slate-200">
                  <span className="text-5xl sm:text-6xl lg:text-[66px] font-bold">D</span>
                  <span>haraneesh </span>
                  <span className="text-5xl sm:text-6xl lg:text-[66px] font-bold">J</span>
                </span>
              </h1>

              <p className="mt-5 text-base sm:text-lg font-medium bg-clip-text text-transparent bg-gradient-to-r from-[#00040f] to-slate-600 dark:from-slate-300 dark:to-slate-100 max-w-xl leading-relaxed">
                {PROFILE.headlineRole}
              </p>
              <p className="mt-1.5 font-mono text-xs sm:text-sm text-slate-600 dark:text-cyan-400/90">
                {PROFILE.headlineStack}
              </p>

              <p className="mt-5 text-sm sm:text-base text-slate-700 dark:text-slate-300 max-w-xl leading-relaxed">
                {PROFILE.objective}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-cyan-500 dark:to-slate-200 px-5 py-2.5 text-sm font-semibold text-white dark:text-[#00040f] shadow-md hover:opacity-95 transition-opacity whitespace-nowrap shrink-0"
                >
                  <FileDown className="h-4 w-4" aria-hidden="true" />
                  <span>View Resume</span>
                </a>
                <button
                  type="button"
                  onClick={() => navigateTo('projects')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-900/70 px-5 py-2.5 text-sm font-semibold text-[#00040f] dark:text-slate-100 hover:border-blue-500 dark:hover:border-cyan-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Explore Projects</span>
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <HeroWorkstationScene />
            </motion.div>
          </div>
        </section>

        {/* 2. ABOUT ME + BENTO SKILL GRID */}
        <section id="aboutme" className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <ScrollReveal>
            <h2 className="font-display text-center font-extrabold text-3xl sm:text-4xl md:text-5xl text-[#00040f] dark:text-slate-200 tracking-tight mb-12">
              About Me
            </h2>
          </ScrollReveal>

          <div className="flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-12">
            <ScrollReveal
              direction="left"
              delay={0.05}
              className="w-full lg:w-[38%] flex flex-col justify-center text-slate-700 dark:text-slate-300 text-base leading-relaxed"
            >
              <div className="mb-6 flex justify-center">
                {photoError ? (
                  <div className="w-40 h-40 sm:w-44 sm:h-44 rounded-full border-4 border-cyan-500 bg-slate-200 dark:bg-[#0B274C] flex flex-col items-center justify-center shadow-lg">
                    <User className="h-12 w-12 text-blue-600 dark:text-cyan-400" aria-hidden="true" />
                    <span className="mt-1 font-display text-xs font-semibold text-[#00040f] dark:text-white">
                      {PROFILE.name}
                    </span>
                  </div>
                ) : (
                  <img
                    src={PROFILE.photoUrl}
                    alt="Portrait of Dharaneesh J"
                    referrerPolicy="no-referrer"
                    onError={() => setPhotoError(true)}
                    className="w-40 h-40 sm:w-44 sm:h-44 rounded-full object-cover object-top border-4 border-cyan-500 shadow-lg"
                  />
                )}
              </div>

              <div className="space-y-3 text-center lg:text-left">
                {PROFILE.bioParagraphs.map((para, idx) => (
                  <p
                    key={idx}
                    className={
                      idx === 0 ? 'font-medium text-[#00040f] dark:text-slate-100' : ''
                    }
                  >
                    {para}
                  </p>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={0.12} className="w-full lg:w-[62%]">
              <div className="relative w-full rounded-xl p-4 sm:p-6 bg-gradient-to-tl from-amber-500 via-orange-500 to-yellow-500 dark:from-[#00040f] dark:to-[#0B274C] border border-slate-300 dark:border-slate-700 shadow-xl">
                <div className="grid grid-cols-2 sm:grid-cols-6 gap-3 sm:gap-4 w-full">
                  {BENTO_SKILLS.map((skill, idx) => (
                    <CursorFlowCard
                      key={skill.id}
                      delay={0.04 * idx}
                      className={`${skill.spanClass} bg-white/88 dark:bg-slate-800/55 backdrop-blur-md p-4 rounded-xl border border-white/60 dark:border-slate-700/90 shadow-md text-[#00040f] dark:text-slate-200`}
                    >
                      <BentoSkillIcon
                        iconKey={skill.iconKey}
                        className="w-6 h-6 mb-2 text-amber-600 dark:text-cyan-300"
                      />
                      <h3 className="text-base sm:text-lg font-bold text-[#00040f] dark:text-slate-100 leading-snug">
                        {skill.title}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                        {skill.description}
                      </p>
                    </CursorFlowCard>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* 3. SKILLS ORB GRID WITH REAL TECH SYMBOLS */}
        <section id="skills" className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <ScrollReveal>
            <h2 className="font-display text-center font-extrabold text-3xl sm:text-4xl md:text-5xl text-[#00040f] dark:text-slate-200 tracking-tight">
              Skills
            </h2>

            <div className="mt-8 flex justify-center">
              <div
                role="tablist"
                aria-label="Filter technical skills"
                className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 p-1.5 shadow-sm"
              >
                {SKILL_CATEGORIES.map((category) => {
                  const isActive = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-cyan-500 dark:to-slate-200 text-white dark:text-[#00040f] shadow-sm'
                          : 'text-slate-600 dark:text-slate-300 hover:text-[#00040f] dark:hover:text-white'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-y-8 gap-x-6 justify-items-center">
            {filteredOrbs.map((orb, idx) => (
              <motion.div
                key={orb.name}
                initial={{ opacity: 0, y: 30, scale: 0.88 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: (idx % 5) * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col items-center gap-2.5 group"
              >
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full shadow-lg shadow-slate-300/80 dark:shadow-lg dark:shadow-blue-500/25 bg-gradient-to-bl from-[#e2e8f0] to-[#ffffff] dark:from-[#051937] dark:to-[#111827] border border-slate-200 dark:border-slate-700/80 grid place-content-center group-hover:scale-110 group-hover:border-cyan-400 transition-all duration-200">
                  <SkillOrbGraphic skillKey={orb.key} name={orb.name} />
                </div>
                <span className="text-sm font-medium text-[#00040f] dark:text-slate-200 whitespace-nowrap">
                  {orb.name}
                </span>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 4. EXPERIENCE */}
        <section id="experience" className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <ScrollReveal>
            <h2 className="font-display text-center font-extrabold text-3xl sm:text-4xl md:text-5xl text-[#00040f] dark:text-slate-200 tracking-tight mb-14">
              Experience
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {EXPERIENCES.map((exp, idx) => (
              <CursorFlowCard
                key={exp.id}
                delay={idx * 0.08}
                className="rounded-3xl border border-slate-300 dark:border-slate-700 bg-white/85 dark:bg-[#040b1d]/85 hover:bg-gradient-to-tl from-[#e8ecf2] to-[#ffffff] dark:from-[#00040F] dark:to-[#0B274C] p-7 shadow-xl"
              >
                <div>
                  <div className="flex items-start gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-slate-300 dark:border-cyan-500/40 bg-slate-100 dark:bg-[#0B274C] font-display text-sm font-bold text-blue-600 dark:text-cyan-300">
                      {exp.organization
                        .split(' ')
                        .slice(0, 2)
                        .map((w) => w[0])
                        .join('')}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-amber-600 via-orange-600 to-yellow-600 dark:from-cyan-400 dark:to-slate-200">
                        {exp.organization}
                      </h3>
                      <p className="text-sm font-semibold text-[#00040f] dark:text-slate-200 mt-0.5">
                        {exp.role}
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 font-mono tabular-nums">
                        {exp.period} · {exp.location}
                      </p>
                    </div>
                  </div>

                  <ul className="mt-6 space-y-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {exp.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-cyan-400"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800 text-xs font-medium text-blue-600 dark:text-cyan-400">
                  {exp.stack.join(' · ')}
                </p>
              </CursorFlowCard>
            ))}
          </div>
        </section>

        {/* 5. PROJECTS */}
        <section id="projects" className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <ScrollReveal>
            <h2 className="font-display text-center font-extrabold text-3xl sm:text-4xl md:text-5xl text-[#00040f] dark:text-slate-200 tracking-tight mb-14">
              Projects
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 auto-rows-fr">
            {PROJECTS.map((project, idx) => (
              <CursorFlowCard
                key={project.id}
                delay={(idx % 3) * 0.08}
                className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white/85 dark:bg-[#040b1d]/85 hover:bg-gradient-to-tl from-[#e8ecf2] to-[#ffffff] dark:from-[#00040F] dark:to-[#0B274C] p-6 shadow-xl"
              >
                <div>
                  <div className="flex items-start gap-4">
                    <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-slate-300 dark:border-cyan-500/40 bg-slate-100 dark:bg-[#0B274C]">
                      <ProjectEmblem emblem={project.emblem} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-display text-lg font-semibold tracking-wide bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-cyan-400 dark:to-slate-200 leading-snug">
                        {project.title}
                      </h3>
                      <p className="mt-1.5 text-xs font-semibold text-[#00040f] dark:text-slate-300">
                        Tech Stack
                      </p>
                      <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                        {project.stack.join(' · ')}
                      </p>
                    </div>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} on GitHub`}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#00040f] dark:text-slate-200 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors"
                    >
                      <Github className="h-5 w-5" aria-hidden="true" />
                      <span>Code</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 dark:text-cyan-400 hover:underline cursor-pointer"
                    >
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      <span>Details</span>
                    </button>
                  </div>
                  <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                    {project.category}
                  </span>
                </div>
              </CursorFlowCard>
            ))}
          </div>
        </section>

        {/* 6. EDUCATION (BEFORE LAST) */}
        <section id="education" className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <ScrollReveal>
            <h2 className="font-display text-center font-extrabold text-3xl sm:text-4xl md:text-5xl text-[#00040f] dark:text-slate-200 tracking-tight mb-12">
              Education
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {EDUCATION.map((edu, idx) => (
              <CursorFlowCard
                key={edu.id}
                delay={idx * 0.1}
                className="rounded-2xl border border-slate-300 dark:border-slate-700 bg-white/85 dark:bg-[#040b1d]/85 p-6 sm:p-7 shadow-lg"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-slate-300 dark:border-cyan-500/40 bg-slate-100 dark:bg-[#0B274C] font-display text-xs font-extrabold text-amber-600 dark:text-amber-400">
                    {edu.shortCode}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-lg sm:text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-amber-500 via-orange-600 to-yellow-500 dark:from-[#ff8a00] dark:to-slate-100 tracking-wide">
                      {edu.institution}
                    </h3>
                    <p className="mt-2 text-base font-semibold text-[#00040f] dark:text-slate-200">
                      {edu.degree}
                    </p>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                      {edu.field}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm font-mono tabular-nums">
                      <span className="text-slate-600 dark:text-slate-400">{edu.period}</span>
                      <span className="font-bold text-blue-600 dark:text-cyan-400">
                        {edu.score}
                      </span>
                    </div>
                  </div>
                </div>
              </CursorFlowCard>
            ))}
          </div>
        </section>

        {/* 7. CERTIFICATIONS & ACTIVITIES (LAST SHOWCASE SECTION) */}
        <section id="certifications" className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <ScrollReveal>
            <h2 className="font-display text-center font-extrabold text-3xl sm:text-4xl md:text-5xl text-[#00040f] dark:text-slate-200 tracking-tight mb-4">
              Certifications &amp; Activities
            </h2>
            <p className="text-center text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-xl mx-auto mb-12">
              Hackathons, verified SQL credentials, technical paper presentations, workshops, and certified NPTEL coursework.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CERTIFICATIONS.map((cert, idx) => (
              <CursorFlowCard
                key={cert.id}
                delay={(idx % 3) * 0.08}
                className="rounded-2xl border border-slate-300 dark:border-slate-700/90 bg-white/85 dark:bg-[#040b1d]/85 hover:bg-gradient-to-tl from-[#e8ecf2] to-[#ffffff] dark:from-[#00040F] dark:to-[#0B274C] p-6 shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-600 dark:text-slate-400">
                    <span className="text-blue-600 dark:text-cyan-400 font-semibold">
                      {cert.category}
                    </span>
                    <span>{cert.scope}</span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#00040f] dark:text-white leading-snug">
                    {cert.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {cert.details}
                  </p>
                  {cert.courses && (
                    <ul className="mt-3 space-y-1.5 text-xs font-medium text-slate-700 dark:text-slate-200">
                      {cert.courses.map((course, cIdx) => (
                        <li key={course} className="flex items-start gap-2">
                          <span className="font-mono text-blue-600 dark:text-cyan-400 tabular-nums">
                            0{cIdx + 1}.
                          </span>
                          <span>{course}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <div className="mt-5 pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
                  <Award className="h-4 w-4 text-amber-500 dark:text-cyan-400 shrink-0" aria-hidden="true" />
                  <span>{cert.issuer}</span>
                </div>
              </CursorFlowCard>
            ))}
          </div>
        </section>

        {/* 8. CONTACT ME */}
        <section id="contact" className="mx-auto max-w-6xl px-6 pt-12 pb-16">
          <ScrollReveal>
            <h2 className="font-display text-center font-extrabold text-3xl sm:text-4xl md:text-5xl text-[#00040f] dark:text-slate-200 tracking-tight mb-2">
              Contact Me
            </h2>
            <p className="text-center text-blue-600 dark:text-cyan-400 font-medium mb-10">
              Let&apos;s Connect !
            </p>
          </ScrollReveal>

          <ScrollReveal direction="zoom" delay={0.08}>
            <div className="flex flex-col md:flex-row justify-between gap-10 bg-gradient-to-tl from-[#e1e1e1] to-[#ffffff] dark:from-[#00040f] dark:to-[#0B274C] border border-slate-300 dark:border-slate-800 rounded-3xl shadow-xl p-6 sm:p-8 md:p-10">
              <div className="flex flex-col justify-center w-full md:w-1/2 text-[#00040f] dark:text-slate-200 gap-5">
                <h3 className="font-display text-2xl sm:text-3xl font-bold">
                  Get In Touch
                </h3>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-md leading-relaxed">
                  Always open to discussing AI/ML engineering, data analytics projects, hackathons, or internship opportunities.
                </p>

                <div className="flex items-center gap-5 text-xl py-1">
                  <a
                    href={PROFILE.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn profile"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 dark:border-slate-700 bg-white/70 dark:bg-slate-900/60 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors"
                  >
                    <Linkedin className="h-5 w-5" aria-hidden="true" />
                  </a>
                  <a
                    href={PROFILE.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub profile"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 dark:border-slate-700 bg-white/70 dark:bg-slate-900/60 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors"
                  >
                    <Github className="h-5 w-5" aria-hidden="true" />
                  </a>
                  <a
                    href={PROFILE.socials.leetcode}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LeetCode profile"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 dark:border-slate-700 bg-white/70 dark:bg-slate-900/60 hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
                  >
                    <Code2 className="h-5 w-5" aria-hidden="true" />
                  </a>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    aria-label="Send email"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 dark:border-slate-700 bg-white/70 dark:bg-slate-900/60 hover:text-rose-600 dark:hover:text-cyan-400 transition-colors"
                  >
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </a>
                </div>

                <div className="space-y-3 text-sm sm:text-base">
                  <div className="flex items-center gap-3">
                    <Phone
                      className="h-4 w-4 text-blue-600 dark:text-cyan-400 shrink-0"
                      aria-hidden="true"
                    />
                    <span className="font-mono tabular-nums">{PROFILE.phone}</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <Mail
                      className="h-4 w-4 text-blue-600 dark:text-cyan-400 shrink-0"
                      aria-hidden="true"
                    />
                    <span className="font-mono text-sm">{PROFILE.email}</span>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-cyan-400 hover:underline cursor-pointer"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin
                      className="h-4 w-4 text-blue-600 dark:text-cyan-400 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{PROFILE.location}</span>
                  </div>
                </div>
              </div>

              <div className="w-full md:w-1/2 bg-white/90 dark:bg-slate-800/50 p-6 sm:p-8 rounded-2xl shadow-inner border border-slate-300 dark:border-slate-700 backdrop-blur-md">
                <form onSubmit={handleContactSubmit} className="flex flex-col gap-4">
                  <div>
                    <label htmlFor="contact-name" className="sr-only">
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      placeholder="Name"
                      value={formData.name}
                      onChange={(e) => {
                        setFormSubmitted(false);
                        setFormData({ ...formData, name: e.target.value });
                      }}
                      required
                      className="w-full p-3 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-[#00040f] dark:text-white focus:ring-2 focus:ring-cyan-400 outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="sr-only">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      placeholder="Email"
                      value={formData.email}
                      onChange={(e) => {
                        setFormSubmitted(false);
                        setFormData({ ...formData, email: e.target.value });
                      }}
                      required
                      className="w-full p-3 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-[#00040f] dark:text-white focus:ring-2 focus:ring-cyan-400 outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-message" className="sr-only">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      placeholder="Message"
                      rows={4}
                      value={formData.message}
                      onChange={(e) => {
                        setFormSubmitted(false);
                        setFormData({ ...formData, message: e.target.value });
                      }}
                      required
                      className="w-full p-3 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-[#00040f] dark:text-white focus:ring-2 focus:ring-cyan-400 outline-none"
                    />
                  </div>

                  {formSubmitted && (
                    <p
                      role="status"
                      className="text-xs sm:text-sm font-medium text-blue-700 dark:text-cyan-300"
                    >
                      Opening your mail client to send to {PROFILE.email}.
                    </p>
                  )}

                  <button
                    type="submit"
                    className="mt-1 inline-flex items-center justify-center gap-2 py-3 px-5 bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-cyan-500 dark:to-slate-200 text-white dark:text-[#00040f] font-semibold text-sm rounded-lg shadow-md hover:opacity-95 transition-opacity duration-200 cursor-pointer"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </button>
                </form>
              </div>
            </div>
          </ScrollReveal>
        </section>
      </main>

      <footer className="relative z-10 border-t border-slate-300/70 dark:border-slate-800/80 py-7">
        <div className="mx-auto max-w-6xl px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-600 dark:text-slate-300">
          <p>
            © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.domain}
          </p>
          <div className="flex items-center gap-6 text-xs font-semibold">
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-cyan-400 hover:underline whitespace-nowrap"
            >
              Resume PDF
            </a>
            <button
              type="button"
              onClick={() => navigateTo('about')}
              className="text-[#00040f] dark:text-slate-200 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors whitespace-nowrap cursor-pointer"
            >
              Back to Top
            </button>
          </div>
        </div>
      </footer>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}
