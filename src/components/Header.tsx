'use client';

import { useState, useEffect } from 'react';
import { useTheme } from 'next-themes';
import { motion, AnimatePresence } from 'framer-motion';

interface NavLink {
  id: string;
  label: string;
  icon: string;
  href: string;
}

const navLinks: NavLink[] = [
  { id: 'hero',         label: 'Inicio',      icon: 'fa-solid fa-house',       href: '#hero' },
  { id: 'about',        label: 'Sobre Mí',    icon: 'fa-solid fa-user',        href: '#about' },
  { id: 'projects',     label: 'Proyectos',   icon: 'fa-solid fa-folder-open', href: '#projects' },
  { id: 'skills',       label: 'Skills',      icon: 'fa-solid fa-code',        href: '#skills' },
  { id: 'certificates', label: 'Certificados',icon: 'fa-solid fa-certificate', href: '#certificates' },
  { id: 'contact',      label: 'Contacto',    icon: 'fa-solid fa-envelope',    href: '#contact' },
];

function scrollToSection(id: string): void {
  if (id === 'hero') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  const element = document.getElementById(id);
  if (!element) return;
  const headerHeight = 64;
  const elementTop = element.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({ top: elementTop - headerHeight, behavior: 'smooth' });
}

export default function Header() {
  const [isScrolled, setIsScrolled]         = useState<boolean>(false);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [activeSection, setActiveSection]   = useState<string>('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [mounted, setMounted]               = useState<boolean>(false);

  const { theme, setTheme } = useTheme();

  // Mounted (hydration safety)
  useEffect(() => setMounted(true), []);

  // Scroll: isScrolled + progress
  useEffect(() => {
    const handleScroll = (): void => {
      const scrollY = window.scrollY;
      const totalHeight = document.body.scrollHeight - window.innerHeight;
      setIsScrolled(scrollY > 50);
      setScrollProgress(totalHeight > 0 ? (scrollY / totalHeight) * 100 : 0);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // IntersectionObserver: sección activa
  useEffect(() => {
    const sectionIds = ['hero', 'about', 'projects', 'skills', 'certificates', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { threshold: 0.3, rootMargin: '-80px 0px -50% 0px' }
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Cerrar menú mobile al resize
  useEffect(() => {
    const handleResize = (): void => {
      if (window.innerWidth >= 768) setMobileMenuOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Bloquear scroll del body con menú mobile abierto
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileMenuOpen]);

  // Cerrar menú mobile al click fuera
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleOutsideClick = (e: MouseEvent): void => {
      const target = e.target as HTMLElement;
      if (!target.closest('#header-root')) setMobileMenuOpen(false);
    };
    document.addEventListener('click', handleOutsideClick);
    return () => document.removeEventListener('click', handleOutsideClick);
  }, [mobileMenuOpen]);

  return (
    <header
      id="header-root"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 dark:bg-slate-950/95 backdrop-blur-md border-b border-slate-200/50 dark:border-slate-800/50 shadow-lg shadow-slate-200/20 dark:shadow-slate-950/20'
          : 'bg-transparent'
      }`}
    >
      {/* Barra de progreso de lectura */}
      <div className="absolute top-0 left-0 w-full h-[2px] bg-slate-200/50 dark:bg-slate-800/50 pointer-events-none">
        <motion.div
          className="h-full origin-left"
          style={{
            background: 'linear-gradient(90deg, #00d4ff, #7c3aed)',
            scaleX: scrollProgress / 100,
          }}
        />
      </div>

      {/* Nav principal */}
      <div className="flex items-center justify-between max-w-7xl mx-auto px-6 h-16">

        {/* Logo */}
        <button
          onClick={() => scrollToSection('hero')}
          className="text-lg font-bold tracking-tight focus:outline-none"
          aria-label="Ir al inicio"
        >
          <span className="text-slate-900 dark:text-white">Edwar</span>
          <span style={{ color: '#00d4ff' }}> Hércules</span>
        </button>

        {/* Links desktop */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${
                activeSection === link.id
                  ? 'text-cyan-400'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/50'
              }`}
            >
              {link.label}
              {activeSection === link.id && (
                <motion.div
                  layoutId="active-nav-indicator"
                  className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-cyan-400"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
            </button>
          ))}
        </nav>

        {/* Controles derecha */}
        <div className="flex items-center gap-2">
          {/* Toggle dark mode */}
          {mounted && (
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 rounded-lg text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/50 transition-all duration-200"
              aria-label="Toggle theme"
            >
              {theme === 'dark'
                ? <i className="fa-solid fa-sun text-yellow-400" />
                : <i className="fa-solid fa-moon" />
              }
            </button>
          )}

          {/* Botón hamburguesa — solo mobile */}
          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-lg text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/50 transition-all duration-200"
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileMenuOpen}
          >
            <motion.div
              animate={mobileMenuOpen ? 'open' : 'closed'}
              className="w-5 h-5 flex flex-col justify-center gap-1.5"
            >
              <motion.span
                variants={{
                  closed: { rotate: 0, y: 0 },
                  open:   { rotate: 45, y: 6 },
                }}
                transition={{ duration: 0.2 }}
                className="block h-0.5 w-5 bg-current rounded-full origin-center"
              />
              <motion.span
                variants={{
                  closed: { opacity: 1, scaleX: 1 },
                  open:   { opacity: 0, scaleX: 0 },
                }}
                transition={{ duration: 0.15 }}
                className="block h-0.5 w-5 bg-current rounded-full"
              />
              <motion.span
                variants={{
                  closed: { rotate: 0, y: 0 },
                  open:   { rotate: -45, y: -6 },
                }}
                transition={{ duration: 0.2 }}
                className="block h-0.5 w-5 bg-current rounded-full origin-center"
              />
            </motion.div>
          </button>
        </div>
      </div>

      {/* Menú mobile fullscreen overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="md:hidden absolute top-full left-0 w-full bg-white dark:bg-slate-950/98 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800"
          >
            <nav className="flex flex-col px-6 py-4 gap-1">
              {navLinks.map((link, index) => (
                <motion.button
                  key={link.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => {
                    scrollToSection(link.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-3 px-4 py-3.5 rounded-xl text-left text-base font-medium transition-colors w-full ${
                    activeSection === link.id
                      ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <i className={`${link.icon} text-sm w-4 text-center ${
                    activeSection === link.id ? 'text-cyan-400' : 'text-slate-400 dark:text-slate-500'
                  }`} />
                  {link.label}
                  {activeSection === link.id && (
                    <span className="ml-auto w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  )}
                </motion.button>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
