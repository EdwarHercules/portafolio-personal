'use client';

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { useSettings } from '@/hooks/useSettings';

const stats = [
  { value: '5+', label: 'Años exp.', icon: 'fa-solid fa-briefcase' },
  { value: '10+', label: 'Proyectos', icon: 'fa-solid fa-folder-open' },
  { value: '40+', label: 'Tecnologías', icon: 'fa-solid fa-code' },
] as const;

const highlights = [
  {
    icon: 'fa-solid fa-cloud',
    color: 'text-cyan-400',
    bg: 'bg-cyan-500/10 border-cyan-500/20',
    title: 'Cloud & DevOps',
    description: 'Migración a GCP, Docker, Apache Airflow, NGINX, Grafana. Lideré la migración completa de infraestructura en producción.',
  },
  {
    icon: 'fa-solid fa-layer-group',
    color: 'text-purple-400',
    bg: 'bg-purple-500/10 border-purple-500/20',
    title: 'Full Stack Development',
    description: 'APIs REST con Java/Spring Boot, frontends con React y Next.js. Sistemas en producción con usuarios reales.',
  },
  {
    icon: 'fa-solid fa-bolt',
    color: 'text-amber-400',
    bg: 'bg-amber-500/10 border-amber-500/20',
    title: 'Ingeniería Eléctrica',
    description: 'Base técnica en sistemas eléctricos, automatización y análisis de datos energéticos. Pensamiento analítico aplicado al software.',
  },
] as const;

const PRIMARY_SKILLS = new Set(['Next.js', 'FastAPI', 'Python', 'MySQL', 'Docker', 'Nginx']);
const skills = ['Next.js', 'FastAPI', 'Python', 'MySQL', 'Docker', 'Nginx', 'Java', 'Spring Boot', 'React', 'Google Cloud'];

interface SocialLink {
  href: string;
  icon: string;
  label: string;
}

const DEFAULT_SOCIALS: SocialLink[] = [
  { href: 'mailto:eduarhercules1999@gmail.com', icon: 'fa-solid fa-envelope', label: 'Email' },
  { href: 'https://www.linkedin.com/in/edwar-h%C3%A9rcules-877897270', icon: 'fa-brands fa-linkedin', label: 'LinkedIn' },
  { href: 'https://github.com/EdwarHercules', icon: 'fa-brands fa-github', label: 'GitHub' },
  { href: 'https://instagram.com/edwar.hercules', icon: 'fa-brands fa-instagram', label: 'Instagram' },
  { href: 'https://wa.me/50488564756', icon: 'fa-brands fa-whatsapp', label: 'WhatsApp' },
];

function parseSocials(settings: Record<string, string>): SocialLink[] {
  try {
    if (settings['social_links']) {
      const parsed = JSON.parse(settings['social_links']) as SocialLink[];
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {}
  return DEFAULT_SOCIALS;
}

const bioParagraphs = [
  "Mi nombre es Edwar Hércules, soy Ingeniero Eléctrico con una formación robusta en programación y análisis de datos. A lo largo de mi carrera, he participado activamente en proyectos de migración a la nube, configuración de servidores web, automatización de flujos de trabajo y análisis de datos energéticos. He desempeñado diversos roles profesionales, incluyendo Analista de Telegestión, Especialista en Telegestión y Contratista en el sector energético, en los cuales he demostrado habilidades avanzadas en tecnologías como Apache Airflow, NGINX, Grafana, y manejo de bases de datos como MySQL y PostgreSQL.",
  "Mi objetivo es continuar mi desarrollo profesional y aplicar mis conocimientos en la creación de soluciones tecnológicas innovadoras, particularmente en el ámbito del desarrollo de sistemas distribuidos, análisis de datos y la administración de entornos en la nube. Me considero una persona altamente detallista, con una gran capacidad para aprender de forma autónoma y liderar equipos multidisciplinarios hacia el éxito en proyectos complejos y desafiantes.",
  "Además de mi formación en Ingeniería Eléctrica, he ampliado mis competencias mediante cursos especializados en desarrollo de software, Machine Learning y nuevas tecnologías como Java, Python, React, y frameworks como Spring Boot y Next.js. Este enfoque multidisciplinario me permite afrontar una amplia gama de proyectos, desde el diseño y desarrollo de APIs REST hasta la automatización de flujos de trabajo complejos y el análisis de grandes volúmenes de datos.",
];

export default function AboutSection(): React.JSX.Element {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [bioExpanded, setBioExpanded] = useState(false);
  const { settings } = useSettings();
  const aboutPhoto = settings['about_photo'] ?? '/graduacion.jpg';
  const cvEs = settings['cv_es'] ?? '';
  const cvEn = settings['cv_en'] ?? '';
  const hasCvEs = cvEs.trim() !== '';
  const hasCvEn = cvEn.trim() !== '';
  const hasAnyCv = hasCvEs || hasCvEn;
  const socials = parseSocials(settings);

  return (
    <section ref={ref} id="about" className="w-full bg-white dark:bg-slate-950 py-24 px-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* ── COLUMNA IZQUIERDA ── */}
        <div className="flex flex-col items-center lg:items-start">

          {/* Foto con borde gradiente animado */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* Glow rotante */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-1 rounded-3xl opacity-60"
              style={{ background: 'conic-gradient(from 0deg, #00d4ff, #7c3aed, #00d4ff)' }}
            />

            {/* Foto */}
            <div className="relative rounded-3xl overflow-hidden w-[280px] h-[320px] sm:w-[340px] sm:h-[380px] lg:w-[380px] lg:h-[420px]">
              <Image
                src={aboutPhoto}
                alt="Edwar Hércules — foto de perfil"
                fill
                className="object-cover object-top"
                priority
              />
              {/* Overlay gradiente inferior */}
              <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black/40 dark:from-slate-950/60 to-transparent" />
            </div>

            {/* Badge superior izquierdo */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.6, type: "spring" }}
              className="absolute -top-4 -left-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl px-4 py-2 shadow-xl"
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-slate-700 dark:text-slate-300 text-xs font-medium">Disponible para proyectos</span>
              </div>
            </motion.div>

            {/* Badge inferior derecho */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.8, type: "spring" }}
              className="absolute -bottom-4 -right-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl px-4 py-3 shadow-xl"
            >
              <div className="flex items-center gap-3">
                <i className="fa-solid fa-location-dot text-cyan-400" />
                <div>
                  <div className="text-slate-900 dark:text-white text-xs font-semibold">Honduras</div>
                  <div className="text-slate-500 text-xs">🌎 Remote friendly</div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Stats row */}
          <div className="grid grid-cols-3 gap-3 mt-14 w-full max-w-[380px]">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 + i * 0.1 }}
                className="bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-3 text-center"
              >
                <i className={`${stat.icon} text-cyan-400 text-sm mb-1 block`} />
                <div className="text-slate-900 dark:text-white font-bold text-lg">{stat.value}</div>
                <div className="text-slate-500 text-xs">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── COLUMNA DERECHA ── */}
        <div>

          {/* Encabezado */}
          <div className="mb-8">
            <motion.p
              className="text-cyan-400 text-sm font-semibold uppercase tracking-widest mb-2"
              initial={{ opacity: 0, y: -10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 }}
            >
              Sobre mí
            </motion.p>
            <motion.h2
              className="text-4xl font-bold text-slate-900 dark:text-white leading-tight mb-4"
              initial={{ opacity: 0, y: -10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
            >
              Ingeniero Eléctrico &<br />
              <span style={{
                background: 'linear-gradient(135deg, #00d4ff, #7c3aed)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}>
                Full Stack Developer
              </span>
            </motion.h2>
            <motion.p
              className="text-slate-600 dark:text-slate-400 text-base leading-relaxed"
              initial={{ opacity: 0, y: -10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.25 }}
            >
              Construyo soluciones robustas que van desde el backend hasta la infraestructura en la nube. Combino mi formación en Ingeniería Eléctrica con desarrollo de software moderno.
            </motion.p>
          </div>

          {/* Highlight cards */}
          <div className="space-y-3 mb-6">
            {highlights.map((h, i) => (
              <motion.div
                key={h.title}
                initial={{ opacity: 0, x: 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.15 }}
                className={`flex gap-4 p-4 rounded-2xl border ${h.bg} transition-all hover:scale-[1.02]`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${h.bg}`}>
                  <i className={`${h.icon} ${h.color}`} />
                </div>
                <div>
                  <h3 className="text-slate-900 dark:text-white font-semibold text-sm mb-1">{h.title}</h3>
                  <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed">{h.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Skill badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.7 }}
          >
            <p className="text-slate-500 text-xs uppercase tracking-widest mb-3">Stack principal</p>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => {
                const isPrimary = PRIMARY_SKILLS.has(skill);
                return (
                  <span
                    key={skill}
                    className={
                      isPrimary
                        ? 'px-3 py-1.5 rounded-full text-xs font-semibold cursor-default border'
                        : 'px-3 py-1.5 bg-slate-200 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs rounded-full hover:border-cyan-500/50 hover:text-cyan-400 transition-colors cursor-default'
                    }
                    style={isPrimary ? {
                      background: 'rgba(0, 212, 255, 0.12)',
                      border: '1.5px solid rgba(0, 212, 255, 0.6)',
                      color: '#00d4ff',
                      boxShadow: '0 0 8px rgba(0, 212, 255, 0.2)',
                    } : undefined}
                  >
                    {isPrimary && <span className="mr-1 opacity-70">★</span>}
                    {skill}
                  </span>
                );
              })}
            </div>
          </motion.div>

          {/* CV + Socials */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.9 }}
            className="flex items-center gap-4 mt-8 flex-wrap"
          >
            {hasCvEs && (
              <a
                href={cvEs}
                download="CV-Edwar-Hercules-ES.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm text-slate-900 transition-all hover:scale-105"
                style={{ background: 'linear-gradient(135deg, #00d4ff, #0099bb)' }}
              >
                <i className="fa-solid fa-download text-xs" />
                CV Español
              </a>
            )}
            {hasCvEn && (
              <a
                href={cvEn}
                download="CV-Edwar-Hercules-EN.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm transition-all hover:scale-105"
                style={{ background: 'linear-gradient(135deg, #7c3aed, #5b21b6)', color: 'white' }}
              >
                <i className="fa-solid fa-download text-xs" />
                CV English
              </a>
            )}
            {!hasAnyCv && (
              <span
                className="flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm text-slate-900 opacity-40 cursor-not-allowed"
                style={{ background: 'linear-gradient(135deg, #00d4ff, #0099bb)' }}
                title="CV no disponible aún"
              >
                <i className="fa-solid fa-download text-xs" />
                Descargar CV
              </span>
            )}

            <div className="w-px h-6 bg-slate-300 dark:bg-slate-700" />

            <div className="flex items-center gap-3 flex-wrap">
              {socials.map((social, i) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-9 h-9 rounded-xl bg-slate-200 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-cyan-400 hover:border-cyan-500/50 transition-all"
                  whileHover={{ scale: 1.2, rotate: 8 }}
                  whileTap={{ scale: 0.9 }}
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.9 + i * 0.05 }}
                >
                  <i className={`${social.icon} text-sm`} />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── BIO COMPLETA COLAPSABLE ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ delay: 1.1 }}
        className="mt-16 max-w-6xl mx-auto"
      >
        <button
          onClick={() => setBioExpanded(!bioExpanded)}
          className="flex items-center gap-2 text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 transition-colors text-sm mx-auto"
        >
          <div className="h-px w-12 bg-slate-300 dark:bg-slate-700" />
          {bioExpanded ? 'Ocultar bio completa' : 'Leer bio completa'}
          <i className={`fa-solid fa-chevron-${bioExpanded ? 'up' : 'down'} text-xs`} />
          <div className="h-px w-12 bg-slate-300 dark:bg-slate-700" />
        </button>

        <AnimatePresence>
          {bioExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="overflow-hidden mt-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {bioParagraphs.map((text, i) => (
                  <div key={i} className="bg-slate-100 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
                    <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{text}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
