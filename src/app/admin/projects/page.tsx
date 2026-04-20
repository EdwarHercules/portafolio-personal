'use client';

import { useState, useEffect, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import DataTable from '@/components/admin/DataTable';
import ConfirmDialog from '@/components/admin/ConfirmDialog';
import ProjectForm from '@/components/admin/ProjectForm';

interface Technology {
  name: string;
  icon: string;
}

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  images?: string[];
  link: string;
  technologies: Technology[] | string;
  display_order: number;
  is_active?: boolean;
  featured?: boolean;
  category?: string;
}

function parseTech(tech: Technology[] | string): Technology[] {
  if (typeof tech === 'string') {
    try { return JSON.parse(tech); } catch { return []; }
  }
  return tech ?? [];
}

function toast(message: string, type: 'success' | 'error') {
  const fn = (window as { __adminToast?: (m: string, t: 'success' | 'error') => void }).__adminToast;
  if (fn) fn(message, type);
}

export default function ProjectsAdminPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Project | null>(null);
  const [deleting, setDeleting] = useState(false);

  const loadProjects = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/projects');
      const data = await res.json();
      setProjects(data);
    } catch {
      toast('Error cargando proyectos', 'error');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProjects();
  }, [loadProjects]);

  async function handleSave(formData: Omit<Project, 'id'>): Promise<{ id: number }> {
    const url = editingProject
      ? `/api/admin/projects/${editingProject.id}`
      : '/api/admin/projects';
    const method = editingProject ? 'PUT' : 'POST';

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });

    if (res.ok) {
      const data = await res.json();
      toast(editingProject ? 'Proyecto actualizado' : 'Proyecto creado', 'success');
      return { id: editingProject?.id ?? data.id };
    } else {
      toast('Error guardando proyecto', 'error');
      throw new Error('Save failed');
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    setDeleting(true);

    // Optimistic: remove from UI
    setProjects((prev) => prev.filter((p) => p.id !== deleteTarget.id));

    const res = await fetch(`/api/admin/projects/${deleteTarget.id}`, { method: 'DELETE' });

    if (res.ok) {
      toast('Proyecto eliminado', 'success');
    } else {
      // Restore on failure
      toast('Error eliminando proyecto', 'error');
      loadProjects();
    }

    setDeleting(false);
    setDeleteTarget(null);
  }

  const columns = [
    {
      key: 'image',
      label: 'Imagen',
      render: (p: Project) => (
        <div className="relative w-14 h-10 rounded overflow-hidden bg-slate-700 flex-shrink-0">
          {p.image && (
            <Image src={p.image} alt={p.title} fill className="object-cover" />
          )}
        </div>
      ),
    },
    {
      key: 'title',
      label: 'Título',
      render: (p: Project) => (
        <div className="flex items-center gap-2">
          <span className="text-slate-100 text-sm">{p.title}</span>
          {p.featured && (
            <span className="flex items-center gap-1 text-xs px-2 py-0.5 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 rounded-full flex-shrink-0">
              ⭐ Destacado
            </span>
          )}
        </div>
      ),
    },
    {
      key: 'technologies',
      label: 'Tecnologías',
      render: (p: Project) => (
        <div className="flex flex-wrap gap-1">
          {parseTech(p.technologies).map((t, i) => (
            <span key={i} className="text-xs bg-slate-700 text-slate-300 px-2 py-0.5 rounded-full">
              {t.name}
            </span>
          ))}
        </div>
      ),
    },
    {
      key: 'link',
      label: 'Link',
      render: (p: Project) =>
        p.link ? (
          <a
            href={p.link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-cyan-400 text-xs hover:underline truncate block max-w-32"
          >
            {p.link}
          </a>
        ) : (
          <span className="text-slate-500 text-xs">—</span>
        ),
    },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-slate-100">Proyectos</h1>
        <button
          onClick={() => { setEditingProject(null); setFormOpen(true); }}
          className="px-4 py-2 text-sm font-medium bg-cyan-500 text-slate-900 rounded-xl hover:bg-cyan-400 transition-colors"
        >
          + Nuevo Proyecto
        </button>
      </div>

      <DataTable
        columns={columns}
        data={projects}
        loading={loading}
        onEdit={(p) => { setEditingProject(p); setFormOpen(true); }}
        onDelete={(p) => setDeleteTarget(p)}
      />

      {/* Slide-over form */}
      <AnimatePresence>
        {formOpen && (
          <ProjectForm
            project={editingProject ? {
              ...editingProject,
              technologies: parseTech(editingProject.technologies),
              featured: !!editingProject.featured,
              category: (editingProject.category as 'Web App' | 'Backend' | 'DevOps' | 'Automation' | 'Alura') ?? 'Web App',
              images: editingProject.images ?? [],
            } : null}
            onSave={handleSave}
            onClose={() => { setFormOpen(false); setEditingProject(null); loadProjects(); }}
          />
        )}
      </AnimatePresence>

      {/* Confirm delete */}
      <ConfirmDialog
        isOpen={!!deleteTarget}
        title="Eliminar proyecto"
        message={`¿Eliminar el proyecto "${deleteTarget?.title}"? Esta acción no se puede deshacer.`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        loading={deleting}
      />
    </div>
  );
}
