'use client';
import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

interface Technology {
  name: string;
  icon: string;
}

type ProjectCategory = 'Web App' | 'Backend' | 'DevOps' | 'Automation' | 'Alura';

interface Project {
  id?: number;
  image: string;
  images?: string[];
  title: string;
  description: string;
  link: string;
  technologies: Technology[];
  category: ProjectCategory;
  featured: boolean;
  display_order?: number;
}

// Data is fetched from /api/projects — no hardcoded array

const categories: (ProjectCategory | 'All')[] = ['All', 'Web App', 'Backend', 'DevOps', 'Automation', 'Alura'];
const PROJECTS_PER_PAGE = 6;

function getProjectImages(project: Project): string[] {
  if (project.images?.length) return project.images;
  if (project.image) return [project.image];
  return [];
}

// ─── Compact Grid Card ────────────────────────────────────────────────────────

interface GridCardProps {
  project: Project;
  index: number;
  onClick: (project: Project) => void;
}

function GridCard({ project, index, onClick }: GridCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3, delay: (index % 6) * 0.05 }}
      layout
      onClick={() => onClick(project)}
      className="group relative rounded-2xl cursor-pointer border border-slate-200 dark:border-slate-800 hover:border-cyan-500/30 bg-white/60 dark:bg-slate-900/60 transition-all duration-200 hover:bg-white dark:hover:bg-slate-900"
    >
      <div className="flex gap-4 p-4 items-start">
        {/* Thumbnail */}
        <div className="relative w-24 h-24 flex-shrink-0 rounded-xl overflow-hidden bg-slate-200 dark:bg-slate-800 flex items-center justify-center">
          {project.image ? (
            <>
              <Image src={project.image} alt={project.title} fill className="object-cover" unoptimized />
              {(project.images?.length ?? 0) > 1 && (
                <div className="absolute bottom-1 right-1 bg-black/60 backdrop-blur rounded-md px-1.5 py-0.5 flex items-center gap-1">
                  <i className="fa-solid fa-images text-white text-[9px]" />
                  <span className="text-white text-[9px] font-medium">{project.images!.length}</span>
                </div>
              )}
            </>
          ) : (
            <i className="fa-solid fa-code text-slate-500 text-xl" />
          )}
        </div>
        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <h3 className="text-slate-900 dark:text-white font-semibold text-sm leading-tight group-hover:text-cyan-400 transition-colors">
              {project.title}
            </h3>
            <span className="text-slate-500 dark:text-slate-600 text-xs px-2 py-0.5 bg-slate-100 dark:bg-slate-800 rounded-full flex-shrink-0">
              {project.category}
            </span>
          </div>
          <p className="text-slate-500 text-xs line-clamp-2 leading-relaxed mb-2">
            {project.description}
          </p>
          <div className="flex items-center justify-between">
            {/* Tech icons */}
            <div className="flex items-center gap-1.5">
              {project.technologies.slice(0, 4).map((tech) => (
                <i
                  key={tech.name}
                  className={`${tech.icon} text-slate-500 hover:text-cyan-400 transition-colors text-sm`}
                  title={tech.name}
                />
              ))}
              {project.technologies.length > 4 && (
                <span className="text-slate-600 text-xs">+{project.technologies.length - 4}</span>
              )}
            </div>
            <div className="flex items-center gap-2">
              {project.link && (
                <i className="fa-solid fa-globe text-slate-600 text-xs" title="Live" />
              )}
              <span className="text-cyan-500 text-xs font-medium">Ver →</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ─── List Card ────────────────────────────────────────────────────────────────

interface ListCardProps {
  project: Project;
  globalIndex: number;
  onClick: (project: Project) => void;
}

function ListCard({ project, globalIndex, onClick }: ListCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 10 }}
      transition={{ duration: 0.2, delay: (globalIndex % 6) * 0.04 }}
      layout
      onClick={() => onClick(project)}
      className="group flex items-center rounded-xl cursor-pointer border border-transparent hover:border-slate-300 dark:hover:border-slate-700 hover:bg-slate-100/50 dark:hover:bg-slate-900/50 transition-all duration-150"
    >
      <div className="flex items-center gap-4 px-4 py-3 w-full">
        {/* Index */}
        <span className="text-slate-400 dark:text-slate-700 text-xs w-5 text-right flex-shrink-0">
          {globalIndex + 1}
        </span>
        {/* Thumbnail mini */}
        <div className="relative w-10 h-10 rounded-lg overflow-hidden flex-shrink-0 bg-slate-800 flex items-center justify-center">
          {project.image ? (
            <Image src={project.image} alt={project.title} fill className="object-cover" unoptimized />
          ) : (
            <i className="fa-solid fa-code text-slate-600 text-xs" />
          )}
        </div>
        {/* Title + category */}
        <div className="flex-1 min-w-0">
          <div className="text-slate-900 dark:text-white text-sm font-medium truncate group-hover:text-cyan-400 transition-colors">
            {project.title}
          </div>
          <div className="text-slate-500 text-xs">{project.category}</div>
        </div>
        {/* Tech icons */}
        <div className="hidden sm:flex items-center gap-2">
          {project.technologies.slice(0, 3).map((tech) => (
            <i
              key={tech.name}
              className={`${tech.icon} text-slate-600 text-sm`}
              title={tech.name}
            />
          ))}
        </div>
        {/* Live badge */}
        {project.link && (
          <span className="hidden sm:flex items-center gap-1 text-emerald-500 text-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Live
          </span>
        )}
        {/* Arrow */}
        <i className="fa-solid fa-chevron-right text-slate-400 dark:text-slate-700 text-xs group-hover:text-cyan-400 transition-colors" />
      </div>
    </motion.div>
  );
}

// ─── Hero Card ────────────────────────────────────────────────────────────────

interface HeroCardProps {
  project: Project;
  onClick: (project: Project) => void;
}

function HeroCard({ project, onClick }: HeroCardProps) {
  const allImages = getProjectImages(project);
  const [heroImgIndex, setHeroImgIndex] = useState(0);

  useEffect(() => {
    if (allImages.length <= 1) return;
    const interval = setInterval(() => {
      setHeroImgIndex((i) => (i + 1) % allImages.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [allImages.length]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
      onClick={() => onClick(project)}
      className="max-w-6xl mx-auto rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 hover:border-cyan-500/30 transition-all cursor-pointer mb-6 grid grid-cols-1 lg:grid-cols-2"
    >
      {/* Left — image with auto-slide */}
      <div className="relative h-64 lg:h-full min-h-[300px] bg-slate-900 flex items-center justify-center overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={heroImgIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0"
          >
            {allImages[heroImgIndex] ? (
              <img
                src={allImages[heroImgIndex]}
                alt={project.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <i className="fa-solid fa-code text-slate-700 text-5xl absolute inset-0 flex items-center justify-center" />
            )}
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/20 to-transparent pointer-events-none" />
        <div className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1.5 bg-cyan-500/20 border border-cyan-500/40 rounded-full text-cyan-400 text-xs font-semibold backdrop-blur-sm">
          ⭐ Proyecto destacado
        </div>
        {/* Dots */}
        {allImages.length > 1 && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
            {allImages.map((_, i) => (
              <button
                key={i}
                onClick={(e) => { e.stopPropagation(); setHeroImgIndex(i); }}
                className={`rounded-full transition-all ${i === heroImgIndex ? 'bg-cyan-400 w-3 h-1.5' : 'bg-white/50 w-1.5 h-1.5'}`}
              />
            ))}
          </div>
        )}
      </div>
      {/* Right — content */}
      <div className="bg-slate-100 dark:bg-slate-900 p-8 flex flex-col justify-between">
        <div>
          <span className="inline-block px-3 py-1 bg-slate-200 dark:bg-slate-800 rounded-full text-slate-600 dark:text-slate-400 text-xs font-medium mb-4">
            {project.category}
          </span>
          <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-3">{project.title}</h3>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-6">{project.description}</p>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech.name}
                className="flex items-center gap-1.5 px-3 py-1 bg-slate-200 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-full text-slate-700 dark:text-slate-300 text-sm"
              >
                <i className={`${tech.icon} text-cyan-400 text-xs`} />
                {tech.name}
              </span>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-3 mt-6">
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-slate-900 text-sm transition-all hover:opacity-90"
              style={{ background: 'linear-gradient(135deg, #00d4ff, #0099bb)' }}
            >
              <i className="fa-solid fa-arrow-up-right-from-square text-xs" />
              Ver proyecto
            </a>
          )}
          <button
            onClick={(e) => { e.stopPropagation(); onClick(project); }}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-sm hover:border-cyan-500/50 hover:text-cyan-400 transition-all"
          >
            <i className="fa-solid fa-expand text-xs" />
            Ver detalles
          </button>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function ProjectsSection() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeFilter, setActiveFilter] = useState<ProjectCategory | 'All'>('All');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [visibleCount, setVisibleCount] = useState(PROJECTS_PER_PAGE);
  const [imgIndex, setImgIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  // Fetch projects from DB
  const fetchProjects = useCallback(async () => {
    try {
      const res = await fetch('/api/projects');
      if (!res.ok) throw new Error('fetch failed');
      const data: Project[] = await res.json();
      setProjects(data);
    } catch {
      // silently keep empty array on error
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  // Reset pagination on filter change
  useEffect(() => {
    setVisibleCount(PROJECTS_PER_PAGE);
  }, [activeFilter]);

  // Lock scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = selectedProject ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  // Reset carousel state when project changes
  useEffect(() => {
    setImgIndex(0);
    setLightboxOpen(false);
  }, [selectedProject]);

  // Keyboard navigation
  useEffect(() => {
    if (!selectedProject) return;
    const imgs = getProjectImages(selectedProject);
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        if (lightboxOpen) setLightboxOpen(false);
        else setSelectedProject(null);
      }
      if (imgs.length > 1) {
        if (e.key === 'ArrowLeft') setImgIndex((i) => (i - 1 + imgs.length) % imgs.length);
        if (e.key === 'ArrowRight') setImgIndex((i) => (i + 1) % imgs.length);
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedProject, lightboxOpen]);

  // Derived data
  const heroProject = projects.find((p) => p.featured) ?? null;
  const secondaryFeatured = projects.filter((p) => p.featured && p !== heroProject);

  const filteredNonFeatured =
    activeFilter === 'All'
      ? projects.filter((p) => !p.featured)
      : projects.filter((p) => p.category === activeFilter);

  const filteredProjects =
    activeFilter === 'All' ? projects : projects.filter((p) => p.category === activeFilter);

  const projectsToShow = filteredNonFeatured.slice(0, visibleCount);
  const hasMore = visibleCount < filteredNonFeatured.length;
  const isExpanded = visibleCount >= filteredNonFeatured.length && filteredNonFeatured.length > PROJECTS_PER_PAGE;
  const remaining = filteredNonFeatured.length - visibleCount;

  const countByCategory = (cat: ProjectCategory | 'All') =>
    cat === 'All' ? projects.length : projects.filter((p) => p.category === cat).length;

  // Modal navigation (between projects)
  const currentIndex = projects.findIndex((p) => p.title === selectedProject?.title);
  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex < projects.length - 1;

  // Current project images
  const projectImages = selectedProject ? getProjectImages(selectedProject) : [];

  return (
    <section id="projects" className="w-full bg-slate-50 dark:bg-slate-950 py-24 px-8">
      <div className="max-w-6xl mx-auto">

        {/* ── Loading skeleton ── */}
        {loading && (
          <div className="animate-pulse space-y-6">
            <div className="h-12 w-48 bg-slate-200 dark:bg-slate-800 rounded-xl" />
            <div className="h-1 w-16 bg-slate-200 dark:bg-slate-800 rounded-full" />
            <div className="h-10 w-full bg-slate-200/50 dark:bg-slate-800/50 rounded-full" />
            <div className="h-72 w-full bg-slate-200/50 dark:bg-slate-800/50 rounded-3xl" />
            <div className="grid grid-cols-2 gap-5">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-28 bg-slate-200/50 dark:bg-slate-800/50 rounded-2xl" />
              ))}
            </div>
          </div>
        )}

        {/* ── Header + content ── */}
        {!loading && (<>
        <div className="flex items-end justify-between mb-4 flex-wrap gap-4">
          <div>
            <h2 className="text-5xl font-bold text-slate-900 dark:text-white tracking-tight">My Projects</h2>
            <div
              className="h-[3px] w-[60px] rounded-full mt-3 mb-4"
              style={{ background: 'linear-gradient(90deg, #00d4ff, #a855f7)' }}
            />
          </div>
          <div className="text-right">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFilter}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="text-slate-500 text-sm"
              >
                {activeFilter === 'All'
                  ? `${projects.length} proyectos en total`
                  : `${filteredProjects.length} proyecto${filteredProjects.length !== 1 ? 's' : ''} en ${activeFilter}`}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* ── Filters + View Toggle ── */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-10">
          {/* Category filters */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`flex items-center gap-1 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeFilter === cat
                    ? 'bg-cyan-500/10 border border-cyan-500/50 text-cyan-400'
                    : 'bg-transparent border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-cyan-500/50 hover:text-cyan-400'
                }`}
              >
                {cat}
                <span
                  className={`text-xs px-1.5 py-0.5 rounded-full ${
                    activeFilter === cat
                      ? 'bg-cyan-500/20 text-cyan-300'
                      : 'bg-slate-200 dark:bg-slate-800 text-slate-500'
                  }`}
                >
                  {countByCategory(cat)}
                </span>
              </button>
            ))}
          </div>
          {/* View mode toggle */}
          <div className="flex items-center gap-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-md transition-colors ${
                viewMode === 'grid' ? 'bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white' : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
              }`}
              title="Vista grilla"
            >
              <i className="fa-solid fa-grip text-sm" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-md transition-colors ${
                viewMode === 'list' ? 'bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white' : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
              }`}
              title="Vista lista"
            >
              <i className="fa-solid fa-list text-sm" />
            </button>
          </div>
        </div>

        {/* ── Content ── */}
        <AnimatePresence mode="wait">

          {/* MODE: All */}
          {activeFilter === 'All' && (
            <motion.div
              key="all-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              {/* Hero project */}
              {heroProject && (
                <HeroCard project={heroProject} onClick={setSelectedProject} />
              )}

              {/* Secondary featured */}
              {secondaryFeatured.length > 0 && (
                <div className="mb-8">
                  <motion.div
                    layout
                    className={
                      viewMode === 'grid'
                        ? 'grid grid-cols-1 md:grid-cols-2 gap-5'
                        : 'flex flex-col'
                    }
                  >
                    {secondaryFeatured.map((project, i) =>
                      viewMode === 'grid' ? (
                        <GridCard
                          key={project.title}
                          project={project}
                          index={i}
                          onClick={setSelectedProject}
                        />
                      ) : (
                        <ListCard
                          key={project.title}
                          project={project}
                          globalIndex={i}
                          onClick={setSelectedProject}
                        />
                      )
                    )}
                  </motion.div>
                </div>
              )}

              {/* Divider */}
              <div className="flex items-center gap-3 mb-6">
                <div className="h-px flex-1 bg-gradient-to-r from-transparent to-slate-200 dark:to-slate-800" />
                <span className="text-slate-500 text-xs font-medium uppercase tracking-widest">
                  Todos los proyectos
                </span>
                <div className="h-px flex-1 bg-gradient-to-l from-transparent to-slate-200 dark:to-slate-800" />
              </div>

              {/* Non-featured grid/list */}
              <AnimatePresence>
                <motion.div
                  layout
                  className={
                    viewMode === 'grid'
                      ? 'grid grid-cols-1 md:grid-cols-2 gap-5'
                      : 'flex flex-col'
                  }
                >
                  {projectsToShow.map((project, i) =>
                    viewMode === 'grid' ? (
                      <GridCard
                        key={project.title}
                        project={project}
                        index={i}
                        onClick={setSelectedProject}
                      />
                    ) : (
                      <ListCard
                        key={project.title}
                        project={project}
                        globalIndex={i}
                        onClick={setSelectedProject}
                      />
                    )
                  )}
                </motion.div>
              </AnimatePresence>
            </motion.div>
          )}

          {/* MODE: Filtered */}
          {activeFilter !== 'All' && (
            <motion.div
              key={`filter-${activeFilter}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              {filteredNonFeatured.length === 0 ? (
                <p className="text-slate-500 text-center py-16">
                  No hay proyectos en esta categoría.
                </p>
              ) : (
                <AnimatePresence>
                  <motion.div
                    layout
                    className={
                      viewMode === 'grid'
                        ? 'grid grid-cols-1 md:grid-cols-2 gap-5'
                        : 'flex flex-col'
                    }
                  >
                    {projectsToShow.map((project, i) =>
                      viewMode === 'grid' ? (
                        <GridCard
                          key={project.title}
                          project={project}
                          index={i}
                          onClick={setSelectedProject}
                        />
                      ) : (
                        <ListCard
                          key={project.title}
                          project={project}
                          globalIndex={i}
                          onClick={setSelectedProject}
                        />
                      )
                    )}
                  </motion.div>
                </AnimatePresence>
              )}
            </motion.div>
          )}

        </AnimatePresence>

        {/* ── Load more / Collapse ── */}
        {(hasMore || isExpanded) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center gap-3 mt-10"
          >
            {hasMore ? (
              <button
                onClick={() => setVisibleCount((prev) => prev + PROJECTS_PER_PAGE)}
                className="flex items-center gap-2 px-6 py-3 rounded-full border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-cyan-500/50 hover:text-cyan-400 transition-all text-sm font-medium"
              >
                <i className="fa-solid fa-plus text-xs" />
                Ver {Math.min(remaining, PROJECTS_PER_PAGE)} proyectos más
                <span className="text-slate-600 text-xs">({remaining} restantes)</span>
              </button>
            ) : (
              <button
                onClick={() => setVisibleCount(PROJECTS_PER_PAGE)}
                className="flex items-center gap-2 px-6 py-3 rounded-full border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-slate-400 dark:hover:border-slate-500 hover:text-slate-700 dark:hover:text-slate-300 transition-all text-sm font-medium"
              >
                <i className="fa-solid fa-chevron-up text-xs" />
                Ver menos
              </button>
            )}
            {/* Progress bar */}
            <div className="flex items-center gap-3 text-xs text-slate-600">
              <div className="w-32 h-1 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${(Math.min(visibleCount, filteredNonFeatured.length) / filteredNonFeatured.length) * 100}%`,
                    background: 'linear-gradient(90deg, #00d4ff, #7c3aed)',
                  }}
                />
              </div>
              {Math.min(visibleCount, filteredNonFeatured.length)} de {filteredNonFeatured.length} proyectos
            </div>
          </motion.div>
        )}

        </>)}
      </div>

      {/* ── Modal ── */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-900/70 dark:bg-slate-950/90 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4"
            onClick={(e) => {
              if (e.target === e.currentTarget) setSelectedProject(null);
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 100, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 100, scale: 0.95 }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-t-3xl sm:rounded-3xl w-full sm:max-w-2xl max-h-[90vh] overflow-y-auto relative"
            >
              {/* ── Carousel header ── */}
              <div className="relative h-72 overflow-hidden rounded-t-3xl bg-slate-200 dark:bg-slate-800 flex items-center justify-center">

                {/* Image with transition */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={imgIndex}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.25 }}
                    className="absolute inset-0 cursor-zoom-in"
                    onClick={() => projectImages.length > 0 && setLightboxOpen(true)}
                  >
                    {projectImages[imgIndex] ? (
                      <img
                        src={projectImages[imgIndex]}
                        alt={`${selectedProject.title} — imagen ${imgIndex + 1}`}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <i className="fa-solid fa-code text-slate-600 text-6xl" />
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>

                <div className="absolute inset-0 bg-gradient-to-t from-slate-200/80 dark:from-slate-900 to-transparent pointer-events-none" />

                {/* Arrow navigation between images */}
                {projectImages.length > 1 && (<>
                  <button
                    onClick={() => setImgIndex((i) => (i - 1 + projectImages.length) % projectImages.length)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-black/40 backdrop-blur rounded-full flex items-center justify-center text-white hover:bg-black/60 transition-all z-10"
                  >
                    <i className="fa-solid fa-chevron-left text-xs" />
                  </button>
                  <button
                    onClick={() => setImgIndex((i) => (i + 1) % projectImages.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-black/40 backdrop-blur rounded-full flex items-center justify-center text-white hover:bg-black/60 transition-all z-10"
                  >
                    <i className="fa-solid fa-chevron-right text-xs" />
                  </button>
                </>)}

                {/* Ampliar badge */}
                {projectImages.length > 0 && (
                  <div className="absolute bottom-10 right-3 bg-black/40 backdrop-blur rounded-lg px-2 py-1 flex items-center gap-1.5 text-white text-xs pointer-events-none">
                    <i className="fa-solid fa-expand text-xs" />
                    Ampliar
                  </div>
                )}

                {/* Dots */}
                {projectImages.length > 1 && (
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
                    {projectImages.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setImgIndex(i)}
                        className={`rounded-full transition-all ${i === imgIndex ? 'bg-cyan-400 w-4 h-1.5' : 'bg-white/50 w-1.5 h-1.5'}`}
                      />
                    ))}
                  </div>
                )}

                {/* Prev/Next project navigation */}
                <div className="absolute top-4 left-4 flex gap-2 z-10">
                  <button
                    onClick={() => hasPrev && setSelectedProject(projects[currentIndex - 1])}
                    disabled={!hasPrev}
                    className="w-9 h-9 bg-white/80 dark:bg-slate-900/80 backdrop-blur border border-slate-300 dark:border-slate-700 rounded-full flex items-center justify-center text-slate-600 dark:text-slate-400 disabled:opacity-30 hover:text-slate-900 dark:hover:text-white transition-all"
                  >
                    <i className="fa-solid fa-chevron-left text-xs" />
                  </button>
                  <button
                    onClick={() => hasNext && setSelectedProject(projects[currentIndex + 1])}
                    disabled={!hasNext}
                    className="w-9 h-9 bg-white/80 dark:bg-slate-900/80 backdrop-blur border border-slate-300 dark:border-slate-700 rounded-full flex items-center justify-center text-slate-600 dark:text-slate-400 disabled:opacity-30 hover:text-slate-900 dark:hover:text-white transition-all"
                  >
                    <i className="fa-solid fa-chevron-right text-xs" />
                  </button>
                </div>

                {/* Close button */}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 w-9 h-9 bg-white/80 dark:bg-slate-900/80 backdrop-blur border border-slate-300 dark:border-slate-700 rounded-full flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-all z-10"
                >
                  <i className="fa-solid fa-xmark" />
                </button>

                <div className="absolute bottom-0 left-0 p-6 z-10">
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{selectedProject.title}</h3>
                  <span className="text-cyan-400 text-sm font-medium">{selectedProject.category}</span>
                </div>
              </div>

              {/* Thumbnails strip */}
              {projectImages.length > 1 && (
                <div className="flex gap-2 px-4 py-3 overflow-x-auto bg-slate-100 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700">
                  {projectImages.map((url, i) => (
                    <button
                      key={i}
                      onClick={() => setImgIndex(i)}
                      className={`relative flex-shrink-0 w-14 h-14 rounded-lg overflow-hidden border-2 transition-all ${
                        i === imgIndex
                          ? 'border-cyan-400 scale-105'
                          : 'border-transparent opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={url} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}

              {/* Modal body */}
              <div className="p-6 space-y-6">
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-base">
                  {selectedProject.description}
                </p>

                <div>
                  <h4 className="text-slate-600 dark:text-slate-400 text-xs font-semibold uppercase tracking-widest mb-3">
                    Tecnologías
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech) => (
                      <span
                        key={tech.name}
                        className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full text-slate-700 dark:text-slate-300 text-sm"
                      >
                        <i className={`${tech.icon} text-cyan-400`} />
                        {tech.name}
                      </span>
                    ))}
                  </div>
                </div>

                {selectedProject.link ? (
                  <a
                    href={selectedProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-3 rounded-xl font-semibold text-slate-900 transition-all hover:opacity-90"
                    style={{ background: 'linear-gradient(135deg, #00d4ff, #0099bb)' }}
                  >
                    <i className="fa-solid fa-arrow-up-right-from-square" />
                    Ver proyecto en vivo
                  </a>
                ) : (
                  <div className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-500 text-sm">
                    <i className="fa-solid fa-lock text-xs" />
                    Proyecto privado — no disponible públicamente
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Lightbox ── */}
      <AnimatePresence>
        {lightboxOpen && selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/95 flex items-center justify-center"
            onClick={() => setLightboxOpen(false)}
          >
            {/* Image */}
            <AnimatePresence mode="wait">
              <motion.img
                key={imgIndex}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                src={projectImages[imgIndex]}
                alt={`${selectedProject.title} — ${imgIndex + 1} de ${projectImages.length}`}
                className="max-w-[95vw] max-h-[90vh] object-contain rounded-xl shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              />
            </AnimatePresence>

            {/* Close */}
            <button
              onClick={() => setLightboxOpen(false)}
              className="absolute top-4 right-4 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-all"
            >
              <i className="fa-solid fa-xmark" />
            </button>

            {/* Arrow navigation */}
            {projectImages.length > 1 && (<>
              <button
                onClick={(e) => { e.stopPropagation(); setImgIndex((i) => (i - 1 + projectImages.length) % projectImages.length); }}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-all"
              >
                <i className="fa-solid fa-chevron-left" />
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); setImgIndex((i) => (i + 1) % projectImages.length); }}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-all"
              >
                <i className="fa-solid fa-chevron-right" />
              </button>
            </>)}

            {/* Counter */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/60 text-sm">
              {imgIndex + 1} / {projectImages.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
