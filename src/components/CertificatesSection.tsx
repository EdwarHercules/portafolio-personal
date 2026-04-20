'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import type { EducationItem, CertificateItem } from '@/types';

// ─── Fallback data ────────────────────────────────────────────────────────────

const fallbackEducation: EducationItem[] = [
  {
    title: 'Ingeniería Eléctrica',
    institution: 'Universidad Nacional Autónoma de Honduras',
    duration: 'Enero 2017 - Noviembre 2022',
    description: 'Ingeniero eléctrico orientado al área de potencias y electrónica.',
    certificateLink: '/pdf/titulo-universitario.pdf',
  },
  {
    title: 'Bachiller Técnico Profesional en Electrónica',
    institution: 'Centro Técnico Hondureño Alemán',
    duration: 'Enero 2011 - Diciembre 2016',
    description: 'Conocimientos en hidráulica, telecomunicaciones, electrónica digital, y reparaciones.',
    certificateLink: '/pdf/titulo-btp-electronica.pdf',
  },
];

const fallbackCertificates: CertificateItem[] = [
  { title: 'Programa ONE de Oracle - Principiante en Programación G5', institution: 'Alura Latam', duration: 'Marzo 2023 - Octubre 2023', description: '10 cursos de capacitación con una carga de trabajo estimada de 75 horas.', link: '/pdf/Principiante-en-Programacion-G5.pdf', category: 'Programación' },
  { title: 'Desarrollo Personal G5 - ONE', institution: 'Alura Latam', duration: 'Marzo 2023 - Octubre 2023', description: '4 cursos de capacitación con una carga de trabajo estimada de 35 horas.', link: '/pdf/DESARROLLO-PERSONAL.pdf', category: 'Desarrollo Personal' },
  { title: 'Java Orientado a Objetos G5 - ONE', institution: 'Alura Latam', duration: 'Marzo 2023 - Octubre 2023', description: '6 cursos de capacitación con una carga de trabajo estimada de 68 horas.', link: '/pdf/Java-orientado-a-objetos.pdf', category: 'Java' },
  { title: 'Integre Aplicaciones Java con Base de Datos - ONE', institution: 'Alura Latam', duration: 'Marzo 2023 - Octubre 2023', description: '3 cursos de capacitación con una carga de trabajo estimada de 35 horas.', link: '/pdf/INTEGRE-APLICACIONES-JAVA-CON-BASE-DE-DATOS.pdf', category: 'Java' },
  { title: 'Java y Springboot - ONE', institution: 'Alura Latam', duration: 'Marzo 2023 - Octubre 2023', description: '3 cursos de capacitación con una carga de trabajo estimada de 35 horas.', link: '/pdf/JAVA-Y-SPRINGBOOT.pdf', category: 'Java' },
  { title: 'Java y Springboot G5 - ONE', institution: 'Alura Latam', duration: 'Marzo 2023 - Octubre 2023', description: '7 cursos de capacitación con una carga de trabajo estimada de 82 horas.', link: '/pdf/JAVA-Y-SPRINGBOOT-G5.pdf', category: 'Java' },
  { title: 'Business Agility G5 - ONE', institution: 'Alura Latam', duration: 'Marzo 2023 - Octubre 2023', description: '4 cursos de capacitación con una carga de trabajo estimada de 26 horas.', link: '/pdf/BUSINESS-Y-AGILITY.pdf', category: 'Negocio' },
  { title: 'Emprendimiento - ONE', institution: 'Alura Latam', duration: 'Marzo 2023 - Octubre 2023', description: '5 cursos de capacitación con una carga de trabajo estimada de 45 horas.', link: '/pdf/EMPRENDIMIENTO.pdf', category: 'Negocio' },
  { title: 'Certificado de Ingles como segunda lengua', institution: 'Sociedad Educacional Internacional Sampedrana', duration: 'Enero 2023 - Julio 2024', description: '8 Modulos de aprendizaje con una duracion de 2 meses cada modulo, 2 horas diarias.', link: '/pdf/Diplomado-ingles.pdf', category: 'Idiomas' },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function extractHours(description: string): string | null {
  const match = description.match(/(\d+)\s*horas?/i);
  return match ? match[1] : null;
}

function getInstitutionAvatar(institution: string): { initials: string; colorClass: string } {
  if (institution.toLowerCase().includes('alura'))
    return { initials: 'AL', colorClass: 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' };
  if (institution.toLowerCase().includes('sociedad') || institution.toLowerCase().includes('seis'))
    return { initials: 'SE', colorClass: 'bg-amber-500/20 text-amber-400 border border-amber-500/30' };
  return {
    initials: institution.slice(0, 2).toUpperCase(),
    colorClass: 'bg-purple-500/20 text-purple-400 border border-purple-500/30',
  };
}

const CATEGORY_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  Java:                  { bg: 'bg-orange-500/20',  text: 'text-orange-400',  border: 'border-orange-500/30'  },
  Negocio:               { bg: 'bg-emerald-500/20', text: 'text-emerald-400', border: 'border-emerald-500/30' },
  'Desarrollo Personal': { bg: 'bg-purple-500/20',  text: 'text-purple-400',  border: 'border-purple-500/30'  },
  Idiomas:               { bg: 'bg-blue-500/20',    text: 'text-blue-400',    border: 'border-blue-500/30'    },
  Programación:          { bg: 'bg-cyan-500/20',    text: 'text-cyan-400',    border: 'border-cyan-500/30'    },
  Otro:                  { bg: 'bg-slate-500/20',   text: 'text-slate-400',   border: 'border-slate-500/30'   },
};

const ALL_CATEGORIES = ['Todos', 'Java', 'Programación', 'Desarrollo Personal', 'Negocio', 'Idiomas', 'Otro'];

// ─── Main component ───────────────────────────────────────────────────────────

export default function CertificatesSection(): React.JSX.Element {
  const [certificates, setCertificates] = useState<CertificateItem[]>(fallbackCertificates);
  const [education, setEducation] = useState<EducationItem[]>(fallbackEducation);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'certificates' | 'education'>('certificates');
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [showAll, setShowAll] = useState(false);

  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  useEffect(() => {
    fetch('/api/certificates')
      .then((r) => r.json())
      .then((data) => {
        if (data.certificates?.length) setCertificates(data.certificates);
        if (data.education?.length) setEducation(data.education);
      })
      .catch(() => { /* keep fallback */ })
      .finally(() => setLoading(false));
  }, []);

  const totalHours = certificates.reduce((sum, cert) => {
    const h = extractHours(cert.description);
    return sum + (h ? parseInt(h) : 0);
  }, 0);

  const categoryCounts = ALL_CATEGORIES.reduce((acc, cat) => {
    acc[cat] = cat === 'Todos'
      ? certificates.length
      : certificates.filter((c) => c.category === cat).length;
    return acc;
  }, {} as Record<string, number>);

  const availableCategories = ALL_CATEGORIES.filter((cat) => categoryCounts[cat] > 0);

  const filteredCerts =
    activeCategory === 'Todos'
      ? certificates
      : certificates.filter((c) => c.category === activeCategory);

  const displayedCerts = showAll ? filteredCerts : filteredCerts.slice(0, 6);

  const downloadFile = (fileUrl: string): void => {
    const link = document.createElement('a');
    link.href = fileUrl;
    link.download = fileUrl.split('/').pop() ?? 'archivo';
    link.click();
  };

  return (
    <section id="certificates" ref={sectionRef} className="w-full py-20 px-8 bg-slate-50 dark:bg-slate-950">
      {/* ── Header ── */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <span className="text-cyan-400 text-sm font-semibold uppercase tracking-widest mb-3 block">
          Educación &amp; Certificados
        </span>
        <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
          Mi formación académica y
          <br />
          <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            certificaciones profesionales
          </span>
        </h2>

        {!loading && (
          <div className="flex flex-wrap justify-center gap-3 mt-6">
            <div className="flex items-center gap-2 px-4 py-2 bg-white/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 rounded-full text-sm">
              <i className="fa-solid fa-graduation-cap text-cyan-400" />
              <span className="text-slate-700 dark:text-slate-300">{education.length} Títulos</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 rounded-full text-sm">
              <i className="fa-solid fa-certificate text-purple-400" />
              <span className="text-slate-700 dark:text-slate-300">{certificates.length}+ Certificados</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 rounded-full text-sm">
              <i className="fa-regular fa-clock text-cyan-400" />
              <span className="text-slate-700 dark:text-slate-300">{totalHours}+ Horas</span>
            </div>
          </div>
        )}
      </motion.div>

      {/* ── Tab switcher ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="flex gap-3 justify-center mb-10"
      >
        {(['education', 'certificates'] as const).map((tab) => {
          const isActive = activeTab === tab;
          const icon = tab === 'education' ? 'fa-solid fa-graduation-cap' : 'fa-solid fa-scroll';
          const label = tab === 'education' ? 'Educación' : 'Certificados';
          const count = tab === 'education' ? education.length : certificates.length;
          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-full border text-sm font-medium transition-all ${
                isActive
                  ? 'bg-cyan-500/20 border-cyan-500 text-cyan-400'
                  : 'bg-slate-100/50 dark:bg-slate-800/50 border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-slate-400 dark:hover:border-slate-600'
              }`}
            >
              <i className={icon} />
              {label}
              <span className="bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs px-1.5 py-0.5 rounded-full">
                {count}
              </span>
            </button>
          );
        })}
      </motion.div>

      {/* ── Tab content ── */}
      <div className="max-w-6xl mx-auto">
        <AnimatePresence mode="wait">
          {activeTab === 'education' ? (
            <motion.div
              key="education"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {loading ? (
                <EducationSkeleton />
              ) : (
                <EducationTimeline education={education} downloadFile={downloadFile} />
              )}
            </motion.div>
          ) : (
            <motion.div
              key="certificates"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
            >
              {/* Category filters */}
              <div className="flex flex-wrap gap-2 mb-8">
                {availableCategories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => { setActiveCategory(cat); setShowAll(false); }}
                    className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                      activeCategory === cat
                        ? 'bg-cyan-500 text-slate-900'
                        : 'bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-cyan-500/50'
                    }`}
                  >
                    {cat} ({categoryCounts[cat]})
                  </button>
                ))}
              </div>

              {loading ? (
                <CertificatesSkeleton />
              ) : (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <AnimatePresence>
                      {displayedCerts.map((cert, index) => (
                        <CertificateCard
                          key={cert.id ?? cert.title}
                          cert={cert}
                          index={index}
                          onDownload={downloadFile}
                        />
                      ))}
                    </AnimatePresence>
                  </div>

                  {filteredCerts.length > 6 && (
                    <div className="flex justify-center mt-8">
                      <button
                        onClick={() => setShowAll(!showAll)}
                        className="flex items-center gap-2 px-6 py-2 text-slate-600 dark:text-slate-400 hover:text-cyan-400 border border-slate-300 dark:border-slate-700 hover:border-cyan-500/50 rounded-full transition-all text-sm"
                      >
                        {showAll
                          ? 'Mostrar menos'
                          : `Ver todos los certificados (${filteredCerts.length})`}
                        <i className={`fa-solid fa-chevron-${showAll ? 'up' : 'down'} text-xs`} />
                      </button>
                    </div>
                  )}
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

// ─── Education timeline ───────────────────────────────────────────────────────

function EducationTimeline({
  education,
  downloadFile,
}: {
  education: EducationItem[];
  downloadFile: (url: string) => void;
}) {
  const nodeGradients = ['from-cyan-500 to-cyan-400', 'from-purple-600 to-purple-500'];
  const accentColors = ['bg-cyan-500', 'bg-purple-500'];

  return (
    <div className="relative max-w-3xl mx-auto">
      {/* Vertical line */}
      <div className="absolute left-6 top-8 bottom-8 w-px bg-gradient-to-b from-cyan-500/50 to-purple-600/50" />

      <div className="space-y-8">
        {education.map((edu, index) => {
          const certLink = edu.certificate_link ?? edu.certificateLink;
          return (
            <motion.div
              key={edu.id ?? edu.title}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative flex gap-6"
            >
              {/* Node */}
              <div
                className={`relative z-10 flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br ${nodeGradients[index % 2]} flex items-center justify-center shadow-lg`}
              >
                <i className="fa-solid fa-graduation-cap text-white text-sm" />
              </div>

              {/* Card */}
              <div className="flex-1 bg-white/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 overflow-hidden relative">
                <div className={`absolute inset-y-0 left-0 w-1 ${accentColors[index % 2]}`} />
                <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-1">{edu.title}</h4>
                <p className="text-cyan-400 text-sm font-medium mb-1">{edu.institution}</p>
                <p className="text-slate-500 text-xs mb-3 flex items-center gap-1">
                  <i className="fa-regular fa-calendar" />
                  {edu.duration}
                </p>
                <p className="text-slate-700 dark:text-slate-300 text-sm mb-4">{edu.description}</p>
                {certLink && (
                  <button
                    onClick={() => downloadFile(certLink)}
                    className="flex items-center gap-2 px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 hover:text-cyan-400 rounded-xl text-sm transition-all"
                  >
                    <i className="fa-solid fa-download text-xs" />
                    Descargar título
                  </button>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Certificate card ─────────────────────────────────────────────────────────

function CertificateCard({
  cert,
  index,
  onDownload,
}: {
  cert: CertificateItem;
  index: number;
  onDownload: (url: string) => void;
}) {
  const avatar = getInstitutionAvatar(cert.institution);
  const category = cert.category ?? 'Otro';
  const catColors = CATEGORY_COLORS[category] ?? CATEGORY_COLORS['Otro'];
  const hours = extractHours(cert.description);
  const year = cert.duration.match(/\d{4}/)?.[0] ?? null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-cyan-500/40 rounded-2xl p-5 transition-all hover:scale-[1.02] flex flex-col gap-3"
    >
      {/* Header row */}
      <div className="flex items-start justify-between gap-2">
        <div
          className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${avatar.colorClass}`}
        >
          {avatar.initials}
        </div>
        <span
          className={`px-2.5 py-1 rounded-full text-xs font-medium border ${catColors.bg} ${catColors.text} ${catColors.border} flex-shrink-0`}
        >
          {category}
        </span>
      </div>

      {/* Title */}
      <div className="flex-1">
        <h4 className="text-slate-900 dark:text-white font-semibold text-sm leading-snug line-clamp-2">{cert.title}</h4>
        <p className="text-slate-500 text-xs mt-1">{cert.institution}</p>
      </div>

      {/* Meta */}
      <div className="flex items-center gap-3 text-xs text-slate-500">
        {hours && (
          <span className="flex items-center gap-1">
            <i className="fa-regular fa-clock text-cyan-400/70" />
            {hours}h
          </span>
        )}
        {year && (
          <span className="flex items-center gap-1">
            <i className="fa-regular fa-calendar text-purple-400/70" />
            {year}
          </span>
        )}
      </div>

      {/* Download button */}
      {cert.link && (
        <button
          onClick={() => onDownload(cert.link)}
          className="flex items-center justify-center gap-2 w-full py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 hover:text-cyan-400 rounded-xl text-xs transition-all"
        >
          <i className="fa-solid fa-download text-xs" />
          Descargar
        </button>
      )}
    </motion.div>
  );
}

// ─── Skeletons ────────────────────────────────────────────────────────────────

function EducationSkeleton() {
  return (
    <div className="space-y-8 max-w-3xl mx-auto">
      {[1, 2].map((i) => (
        <div key={i} className="flex gap-6">
          <div className="w-12 h-12 rounded-full bg-slate-200 dark:bg-slate-800 animate-pulse flex-shrink-0" />
          <div className="flex-1 bg-slate-200 dark:bg-slate-800 rounded-2xl h-40 animate-pulse" />
        </div>
      ))}
    </div>
  );
}

function CertificatesSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="bg-slate-200 dark:bg-slate-800 rounded-2xl h-40 animate-pulse" />
      ))}
    </div>
  );
}
