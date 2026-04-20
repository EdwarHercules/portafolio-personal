'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';

// ─── Types ───────────────────────────────────────────────────────────────────

type SkillLevel = 'Advanced' | 'Intermediate' | 'Beginner';

interface Skill {
  name: string;
  icon: string;
  level: SkillLevel;
  recent?: boolean;
}

interface SkillCategory {
  category: string;
  skills: Skill[];
}

// ─── Hooks ───────────────────────────────────────────────────────────────────

function useCounter(end: number, duration: number = 1500) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let startTime: number;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [isInView, end, duration]);

  return { count, ref };
}

// ─── Color maps ───────────────────────────────────────────────────────────────

const categoryColors: Record<string, { icon: string; bg: string }> = {
  'Programming Languages':        { icon: 'text-cyan-400',    bg: 'bg-cyan-500/10 border-cyan-500/20' },
  'Frameworks & Libraries':       { icon: 'text-purple-400',  bg: 'bg-purple-500/10 border-purple-500/20' },
  'Databases':                    { icon: 'text-blue-400',    bg: 'bg-blue-500/10 border-blue-500/20' },
  'Tools & Platforms':            { icon: 'text-orange-400',  bg: 'bg-orange-500/10 border-orange-500/20' },
  'Version Control & Monitoring': { icon: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/20' },
  'Networking & Automation':      { icon: 'text-yellow-400',  bg: 'bg-yellow-500/10 border-yellow-500/20' },
  'Electrical Engineering Skills':{ icon: 'text-rose-400',    bg: 'bg-rose-500/10 border-rose-500/20' },
};

const categoryBarGradient: Record<string, string> = {
  'Programming Languages':        'from-cyan-500 to-cyan-400',
  'Frameworks & Libraries':       'from-purple-500 to-purple-400',
  'Databases':                    'from-blue-500 to-blue-400',
  'Tools & Platforms':            'from-orange-500 to-orange-400',
  'Version Control & Monitoring': 'from-emerald-500 to-emerald-400',
  'Networking & Automation':      'from-yellow-500 to-yellow-400',
  'Electrical Engineering Skills':'from-rose-500 to-rose-400',
};

const categoryAccentHex: Record<string, string> = {
  'Programming Languages':        '#00d4ff',
  'Frameworks & Libraries':       '#a855f7',
  'Databases':                    '#3b82f6',
  'Tools & Platforms':            '#f97316',
  'Version Control & Monitoring': '#10b981',
  'Networking & Automation':      '#eab308',
  'Electrical Engineering Skills':'#f43f5e',
};

// ─── SkillRow ─────────────────────────────────────────────────────────────────

interface SkillRowProps {
  skill: Skill;
  index: number;
  categoryColor?: string;
}

function SkillRow({ skill, index, categoryColor }: SkillRowProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  const levelToPercent: Record<SkillLevel, number> = {
    Advanced: 90,
    Intermediate: 60,
    Beginner: 30,
  };

  const levelConfig: Record<SkillLevel, { bar: string; badge: string; label: string }> = {
    Advanced: {
      bar: categoryColor ?? 'from-cyan-500 to-cyan-400',
      badge: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
      label: 'Avanzado',
    },
    Intermediate: {
      bar: 'from-amber-500 to-amber-400',
      badge: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
      label: 'Intermedio',
    },
    Beginner: {
      bar: 'from-slate-500 to-slate-400',
      badge: 'bg-slate-500/10 text-slate-400 border-slate-500/20',
      label: 'Aprendiendo',
    },
  };

  const config = levelConfig[skill.level];
  const percent = levelToPercent[skill.level];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      className="space-y-1.5"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <i className={`${skill.icon} text-sm text-slate-400`}></i>
          <span className="text-slate-700 dark:text-slate-300 text-sm font-medium">{skill.name}</span>
          {skill.recent && (
            <span className="text-emerald-400/70 flex items-center">
              <i className="fa-solid fa-arrow-trend-up text-xs"></i>
            </span>
          )}
        </div>
        <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${config.badge}`}>
          {config.label}
        </span>
      </div>
      <div className="h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
        <motion.div
          className={`h-full rounded-full bg-gradient-to-r ${config.bar}`}
          initial={{ width: 0 }}
          animate={{ width: isInView ? `${percent}%` : 0 }}
          transition={{ duration: 0.8, delay: index * 0.06, ease: 'easeOut' }}
        />
      </div>
    </motion.div>
  );
}

// ─── Main Component ──────────────────────────────────────────────────────────

const skillsData: SkillCategory[] = [
  {
    category: 'Programming Languages',
    skills: [
      { name: 'Python',     icon: 'fa-brands fa-python',   level: 'Advanced' },
      { name: 'Java',       icon: 'fa-brands fa-java',     level: 'Advanced' },
      { name: 'JavaScript', icon: 'fa-brands fa-js',       level: 'Intermediate' },
      { name: 'SQL',        icon: 'fa-solid fa-database',  level: 'Advanced' },
      { name: 'HTML',       icon: 'fa-brands fa-html5',    level: 'Advanced' },
      { name: 'CSS',        icon: 'fa-brands fa-css3-alt', level: 'Advanced' },
    ],
  },
  {
    category: 'Frameworks & Libraries',
    skills: [
      { name: 'Spring Boot', icon: 'fa-brands fa-java',   level: 'Advanced' },
      { name: 'React',       icon: 'fa-brands fa-react',  level: 'Advanced', recent: true },
      { name: 'FastAPI',     icon: 'fa-brands fa-python', level: 'Advanced', recent: true },
      { name: 'Next.js',     icon: 'fa-brands fa-react',  level: 'Advanced', recent: true },
      { name: 'Django',      icon: 'fa-brands fa-python', level: 'Beginner' },
    ],
  },
  {
    category: 'Databases',
    skills: [
      { name: 'MySQL',        icon: 'fa-solid fa-database', level: 'Advanced' },
      { name: 'MSSQL',        icon: 'fa-solid fa-database', level: 'Intermediate' },
      { name: 'MongoDB',      icon: 'fa-solid fa-database', level: 'Beginner' },
      { name: 'PostgreSQL',   icon: 'fa-solid fa-database', level: 'Intermediate' },
      { name: 'SQLite',       icon: 'fa-solid fa-database', level: 'Intermediate' },
      { name: 'Google Cloud', icon: 'fa-brands fa-google',  level: 'Intermediate' },
    ],
  },
  {
    category: 'Tools & Platforms',
    skills: [
      { name: 'Docker',         icon: 'fa-brands fa-docker',  level: 'Advanced' },
      { name: 'Docker Compose', icon: 'fa-brands fa-docker',  level: 'Advanced' },
      { name: 'Linux',          icon: 'fa-solid fa-linux',    level: 'Intermediate' },
      { name: 'Windows',        icon: 'fa-brands fa-windows', level: 'Advanced' },
    ],
  },
  {
    category: 'Version Control & Monitoring',
    skills: [
      { name: 'GitHub',   icon: 'fa-brands fa-github',    level: 'Advanced' },
      { name: 'GitLab',   icon: 'fa-brands fa-gitlab',    level: 'Intermediate' },
      { name: 'Git',      icon: 'fa-brands fa-git',       level: 'Advanced' },
      { name: 'Grafana',  icon: 'fa-brands fa-grafana',   level: 'Intermediate' },
      { name: 'Power BI', icon: 'fa-brands fa-microsoft', level: 'Intermediate' },
    ],
  },
  {
    category: 'Networking & Automation',
    skills: [
      { name: 'VPN',            icon: 'fa-solid fa-network-wired', level: 'Intermediate' },
      { name: 'Proxies',        icon: 'fa-solid fa-server',        level: 'Intermediate' },
      { name: 'Apache Airflow', icon: 'fa-solid fa-plug',          level: 'Advanced' },
      { name: 'IP Management',  icon: 'fa-solid fa-plug',          level: 'Intermediate' },
      { name: 'NGINX',          icon: 'fa-brands fa-github',       level: 'Intermediate' },
    ],
  },
  {
    category: 'Electrical Engineering Skills',
    skills: [
      { name: 'Circuit Design',         icon: 'fa-solid fa-plug',             level: 'Advanced' },
      { name: 'Power Systems',          icon: 'fa-solid fa-bolt',             level: 'Intermediate' },
      { name: 'Control Systems',        icon: 'fa-solid fa-cogs',             level: 'Intermediate' },
      { name: 'Microcontrollers',       icon: 'fa-solid fa-microchip',        level: 'Advanced' },
      { name: 'Electromagnetic Fields', icon: 'fa-solid fa-bolt',             level: 'Beginner' },
      { name: 'AutoCAD',                icon: 'fa-solid fa-drafting-compass', level: 'Intermediate' },
      { name: 'CadeSimu',               icon: 'fa-solid fa-cogs',             level: 'Advanced' },
      { name: 'Logo',                   icon: 'fa-solid fa-cogs',             level: 'Advanced' },
    ],
  },
];

const categoryIcons: Record<string, string> = {
  'Programming Languages':        'fa-solid fa-code',
  'Frameworks & Libraries':       'fa-solid fa-layer-group',
  'Databases':                    'fa-solid fa-database',
  'Tools & Platforms':            'fa-solid fa-wrench',
  'Version Control & Monitoring': 'fa-brands fa-git-alt',
  'Networking & Automation':      'fa-solid fa-network-wired',
  'Electrical Engineering Skills':'fa-solid fa-bolt',
};

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<string>('Programming Languages');
  const [levelFilter, setLevelFilter] = useState<SkillLevel | 'All'>('All');

  const filteredSkillsData =
    levelFilter === 'All'
      ? skillsData
      : skillsData
          .map((cat) => ({ ...cat, skills: cat.skills.filter((s) => s.level === levelFilter) }))
          .filter((cat) => cat.skills.length > 0);

  const handleLevelFilter = (lvl: SkillLevel | 'All') => {
    setLevelFilter(lvl);
    const newFiltered =
      lvl === 'All'
        ? skillsData
        : skillsData
            .map((cat) => ({ ...cat, skills: cat.skills.filter((s) => s.level === lvl) }))
            .filter((cat) => cat.skills.length > 0);
    const stillValid = newFiltered.some((c) => c.category === activeCategory);
    if (!stillValid && newFiltered[0]) setActiveCategory(newFiltered[0].category);
  };

  const totalFilteredSkills = filteredSkillsData.reduce((sum, cat) => sum + cat.skills.length, 0);
  const activeData = filteredSkillsData.find((c) => c.category === activeCategory) ?? filteredSkillsData[0];

  const categories   = useCounter(7);
  const technologies = useCounter(43);
  const years        = useCounter(5);

  return (
    <section id="skills" className="w-full bg-white dark:bg-slate-950 py-24 px-8">
      {/* Header */}
      <motion.div
        className="text-center mb-6"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-5xl font-bold text-slate-900 dark:text-white tracking-tight mb-4">My Skills</h2>
        <div className="flex justify-center mb-4">
          <div
            className="h-1 w-[60px] rounded-full"
            style={{ background: 'linear-gradient(to right, #00d4ff, #a855f7)' }}
          />
        </div>
        <p className="text-slate-600 dark:text-slate-400 text-lg">Tecnologías y herramientas que manejo</p>
      </motion.div>

      {/* Stats bar */}
      <div className="flex justify-center gap-12 mb-10">
        <div className="text-center">
          <div ref={categories.ref} className="text-4xl font-bold text-cyan-400">
            {categories.count}
          </div>
          <div className="text-slate-500 text-sm mt-1">Categorías</div>
        </div>
        <div className="text-center">
          <div ref={technologies.ref} className="text-4xl font-bold text-cyan-400">
            {technologies.count}+
          </div>
          <div className="text-slate-500 text-sm mt-1">Tecnologías</div>
        </div>
        <div className="text-center">
          <div ref={years.ref} className="text-4xl font-bold text-cyan-400">
            {years.count}+
          </div>
          <div className="text-slate-500 text-sm mt-1">Años de práctica</div>
        </div>
      </div>

      {/* Level filter */}
      <div className="flex justify-center gap-2 mb-3">
        {(['All', 'Advanced', 'Intermediate', 'Beginner'] as const).map((lvl) => (
          <button
            key={lvl}
            onClick={() => handleLevelFilter(lvl)}
            className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-all ${
              levelFilter === lvl
                ? lvl === 'All'
                  ? 'bg-slate-200 dark:bg-slate-700 border-slate-300 dark:border-slate-600 text-slate-900 dark:text-white'
                  : lvl === 'Advanced'
                  ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400'
                  : lvl === 'Intermediate'
                  ? 'bg-amber-500/10 border-amber-500/40 text-amber-400'
                  : 'bg-slate-500/10 border-slate-500/40 text-slate-400'
                : 'bg-transparent border-slate-200 dark:border-slate-800 text-slate-500 hover:border-slate-300 dark:hover:border-slate-700 hover:text-slate-600 dark:hover:text-slate-400'
            }`}
          >
            {lvl === 'All'
              ? 'Todos los niveles'
              : lvl === 'Advanced'
              ? 'Avanzado'
              : lvl === 'Intermediate'
              ? 'Intermedio'
              : 'Aprendiendo'}
          </button>
        ))}
      </div>

      {/* Filter counter */}
      <AnimatePresence>
        {levelFilter !== 'All' && (
          <motion.p
            key="filter-counter"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            className="text-center text-slate-500 text-xs mb-6"
          >
            Mostrando {totalFilteredSkills} skills en {filteredSkillsData.length} categoría
            {filteredSkillsData.length !== 1 ? 's' : ''}
          </motion.p>
        )}
      </AnimatePresence>

      {/* Sidebar + Detail panel */}
      <div className="flex flex-col md:flex-row gap-4 max-w-5xl mx-auto mt-6">

        {/* ── Left sidebar: category list ── */}
        <motion.div
          className="flex flex-row md:flex-col gap-2 md:w-56 shrink-0 overflow-x-auto md:overflow-x-visible pb-2 md:pb-0"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          {filteredSkillsData.map((cat, index) => {
            const isActive = activeCategory === cat.category;
            const colors   = categoryColors[cat.category] ?? { icon: 'text-cyan-400', bg: 'bg-cyan-500/10 border-cyan-500/20' };
            const icon     = categoryIcons[cat.category] ?? 'fa-solid fa-star';
            const hex      = categoryAccentHex[cat.category];

            return (
              <motion.button
                key={cat.category}
                onClick={() => setActiveCategory(cat.category)}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl border text-left transition-all duration-200 shrink-0 md:shrink ${
                  isActive
                    ? 'bg-slate-200/80 dark:bg-slate-800/80 text-slate-900 dark:text-white'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-100/40 dark:bg-slate-900/40 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-700 hover:text-slate-700 dark:hover:text-slate-300'
                }`}
                style={isActive ? { borderColor: hex + '60', borderLeftColor: hex, borderLeftWidth: '3px' } : {}}
              >
                <div className={`w-7 h-7 rounded-lg flex items-center justify-center border shrink-0 ${colors.bg}`}>
                  <i className={`${icon} ${colors.icon} text-xs`}></i>
                </div>
                <div className="min-w-0 hidden md:block">
                  <p className={`text-xs font-medium leading-tight ${isActive ? 'text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-400'}`}>
                    {cat.category}
                  </p>
                  <p className="text-slate-600 text-[10px] mt-0.5">{cat.skills.length} tecnologías</p>
                </div>
                {/* Mobile: just show count badge */}
                <span className="md:hidden text-[10px] text-slate-600 shrink-0">{cat.skills.length}</span>
              </motion.button>
            );
          })}
        </motion.div>

        {/* ── Right: detail panel ── */}
        <div className="flex-1 min-h-[320px]">
          <AnimatePresence mode="wait">
            {activeData && (
              <motion.div
                key={activeData.category}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.22, ease: 'easeOut' }}
                className="rounded-2xl border bg-white/60 dark:bg-slate-900/60 backdrop-blur-sm p-6 h-full"
                style={{
                  borderColor: (categoryAccentHex[activeData.category] ?? '#00d4ff') + '30',
                  borderLeftColor: categoryAccentHex[activeData.category] ?? '#00d4ff',
                  borderLeftWidth: '3px',
                }}
              >
                {/* Panel header */}
                <div className="flex items-center gap-3 mb-5">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center border ${
                      (categoryColors[activeData.category] ?? { bg: 'bg-cyan-500/10 border-cyan-500/20' }).bg
                    }`}
                  >
                    <i
                      className={`${categoryIcons[activeData.category] ?? 'fa-solid fa-star'} ${
                        (categoryColors[activeData.category] ?? { icon: 'text-cyan-400' }).icon
                      } text-lg`}
                    ></i>
                  </div>
                  <div>
                    <h3 className="text-slate-900 dark:text-white font-bold text-base">{activeData.category}</h3>
                    <p className="text-slate-500 text-xs mt-0.5">{activeData.skills.length} tecnologías</p>
                  </div>
                </div>

                {/* Skill rows */}
                <div className="space-y-3">
                  {activeData.skills.map((skill, i) => (
                    <SkillRow
                      key={skill.name}
                      skill={skill}
                      index={i}
                      categoryColor={
                        skill.level === 'Advanced'
                          ? categoryBarGradient[activeData.category]
                          : undefined
                      }
                    />
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Legend */}
      <div className="flex justify-center gap-8 mt-10 flex-wrap">
        <div className="flex items-center gap-2 text-sm">
          <div className="w-8 h-1.5 rounded-full bg-gradient-to-r from-cyan-500 to-cyan-400" />
          <span className="text-slate-500">Avanzado (90%)</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <div className="w-8 h-1.5 rounded-full bg-gradient-to-r from-amber-500 to-amber-400" />
          <span className="text-slate-500">Intermedio (60%)</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <div className="w-8 h-1.5 rounded-full bg-gradient-to-r from-slate-500 to-slate-400" />
          <span className="text-slate-500">Aprendiendo (30%)</span>
        </div>
      </div>
    </section>
  );
}
