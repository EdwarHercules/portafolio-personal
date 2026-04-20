'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useSettings } from '@/hooks/useSettings';

const TITLES = ['Full Stack Developer', 'Ingeniero Eléctrico', 'Cloud & DevOps Enthusiast'];

const PARTICLES: { x: number; y: number; size: number; duration: number; delay: number }[] = [
  { x: 5,  y: 10, size: 3, duration: 6,  delay: 0   },
  { x: 15, y: 25, size: 2, duration: 8,  delay: 1   },
  { x: 25, y: 60, size: 4, duration: 7,  delay: 2   },
  { x: 35, y: 80, size: 2, duration: 9,  delay: 0.5 },
  { x: 45, y: 15, size: 3, duration: 6,  delay: 1.5 },
  { x: 55, y: 45, size: 2, duration: 8,  delay: 3   },
  { x: 65, y: 70, size: 4, duration: 7,  delay: 0.8 },
  { x: 75, y: 30, size: 2, duration: 9,  delay: 2.5 },
  { x: 85, y: 55, size: 3, duration: 6,  delay: 1.2 },
  { x: 92, y: 85, size: 2, duration: 8,  delay: 0.3 },
  { x: 10, y: 90, size: 4, duration: 7,  delay: 2.2 },
  { x: 20, y: 40, size: 2, duration: 9,  delay: 3.5 },
  { x: 30, y: 5,  size: 3, duration: 6,  delay: 1.8 },
  { x: 50, y: 95, size: 2, duration: 8,  delay: 0.6 },
  { x: 70, y: 8,  size: 4, duration: 7,  delay: 2.8 },
  { x: 80, y: 75, size: 2, duration: 9,  delay: 1.4 },
  { x: 90, y: 20, size: 3, duration: 6,  delay: 3.2 },
  { x: 42, y: 50, size: 2, duration: 8,  delay: 0.9 },
];

function useTypewriter(titles: string[]) {
  const [displayText, setDisplayText] = useState('');
  const [titleIndex, setTitleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = titles[titleIndex];

    if (!isDeleting && displayText === current) {
      const pause = setTimeout(() => setIsDeleting(true), 2000);
      return () => clearTimeout(pause);
    }

    if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setTitleIndex((i) => (i + 1) % titles.length);
      return;
    }

    const speed = isDeleting ? 40 : 80;
    const timeout = setTimeout(() => {
      setDisplayText(isDeleting ? current.slice(0, displayText.length - 1) : current.slice(0, displayText.length + 1));
    }, speed);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, titleIndex, titles]);

  return displayText;
}

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

export default function HeroSection() {
  const displayText = useTypewriter(TITLES);
  const { settings } = useSettings();
  const heroPhoto = settings['hero_photo'] ?? '/traje.jpg';
  const cvEs = settings['cv_es'] ?? '';
  const cvEn = settings['cv_en'] ?? '';
  const hasCvEs = cvEs.trim() !== '';
  const hasCvEn = cvEn.trim() !== '';
  const hasAnyCv = hasCvEs || hasCvEn;

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-white dark:bg-slate-950"
    >
      {/* Particles */}
      {PARTICLES.map((p, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            backgroundColor: '#00d4ff',
          }}
          animate={{ y: [0, -20, 0], opacity: [0.2, 0.6, 0.2] }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pt-20 pb-24 flex flex-col md:flex-row items-center gap-12 md:gap-16">

        {/* Left — Text */}
        <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left order-2 md:order-1">

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2 mb-6 px-4 py-1 rounded-full text-sm"
            style={{
              background: 'rgba(0, 212, 255, 0.1)',
              border: '1px solid rgba(0, 212, 255, 0.3)',
              color: '#00d4ff',
            }}
          >
            <span>👋</span>
            <span>Disponible para proyectos freelance</span>
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-5xl md:text-6xl font-bold text-slate-900 dark:text-white mb-2 leading-tight"
          >
            Edwar{' '}
            <span
              className="relative inline-block"
              style={{
                color: '#00d4ff',
                textDecoration: 'underline',
                textDecorationColor: 'rgba(0, 212, 255, 0.4)',
                textUnderlineOffset: '6px',
              }}
            >
              Hércules
            </span>
          </motion.h1>

          {/* Typewriter */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-2xl md:text-3xl font-semibold mb-4 h-10 flex items-center text-slate-700 dark:text-slate-200"
          >
            {displayText}
            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.8, repeat: Infinity }}
              style={{ color: '#00d4ff', marginLeft: 2 }}
            >
              |
            </motion.span>
          </motion.div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="text-lg mb-8 max-w-md text-slate-600 dark:text-slate-400"
          >
            Construyo soluciones robustas — desde el backend hasta la infraestructura.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(0, 212, 255, 0.5)' }}
              whileTap={{ scale: 0.98 }}
              onClick={() => scrollTo('projects')}
              className="px-8 py-3 rounded-full font-bold text-black transition-colors"
              style={{ backgroundColor: '#00d4ff' }}
            >
              Ver mis proyectos
            </motion.button>

            {hasCvEs && (
              <motion.a
                href={cvEs}
                download="CV-Edwar-Hercules-ES.pdf"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ backgroundColor: 'rgba(0, 212, 255, 0.1)' }}
                whileTap={{ scale: 0.98 }}
                className="px-6 py-3 rounded-full font-semibold transition-colors flex items-center justify-center gap-2"
                style={{ border: '2px solid #00d4ff', color: '#00d4ff', backgroundColor: 'transparent' }}
              >
                <i className="fa-solid fa-download text-sm" />
                CV Español
              </motion.a>
            )}
            {hasCvEn && (
              <motion.a
                href={cvEn}
                download="CV-Edwar-Hercules-EN.pdf"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ backgroundColor: 'rgba(124, 58, 237, 0.1)' }}
                whileTap={{ scale: 0.98 }}
                className="px-6 py-3 rounded-full font-semibold transition-colors flex items-center justify-center gap-2"
                style={{ border: '2px solid #7c3aed', color: '#7c3aed', backgroundColor: 'transparent' }}
              >
                <i className="fa-solid fa-download text-sm" />
                CV English
              </motion.a>
            )}
            {!hasAnyCv && (
              <span
                className="px-6 py-3 rounded-full font-semibold flex items-center gap-2 opacity-40 cursor-not-allowed"
                style={{ border: '2px solid #00d4ff', color: '#00d4ff' }}
                title="CV no disponible aún"
              >
                <i className="fa-solid fa-download text-sm" />
                Descargar CV
              </span>
            )}
          </motion.div>
        </div>

        {/* Right — Photo */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="order-1 md:order-2 flex-shrink-0"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="relative"
            style={{
              width: 280,
              height: 280,
            }}
          >
            {/* Glow ring */}
            <div
              className="absolute inset-0 rounded-full"
              style={{ boxShadow: '0 0 30px rgba(0, 212, 255, 0.3)', borderRadius: '50%' }}
            />
            <Image
              src={heroPhoto}
              alt="Edwar Hércules"
              fill
              className="rounded-full object-cover"
              style={{ border: '4px solid #00d4ff' }}
              sizes="(max-width: 768px) 200px, 280px"
              priority
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 cursor-pointer border-none bg-transparent"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        onClick={() => scrollTo('about')}
        aria-label="Scroll hacia abajo"
      >
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#00d4ff"
          strokeOpacity="0.7"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="6 9 12 15 18 9" />
          <polyline points="6 14 12 20 18 14" />
        </svg>
      </motion.button>
    </section>
  );
}
