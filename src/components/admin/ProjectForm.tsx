'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface Technology {
  name: string;
  icon: string;
}

type ProjectCategory = 'Web App' | 'Backend' | 'DevOps' | 'Automation' | 'Alura';

interface Project {
  id?: number;
  title: string;
  description: string;
  image: string;
  images?: string[];
  link: string;
  technologies: Technology[];
  display_order: number;
  is_active?: boolean;
  featured?: boolean;
  category?: ProjectCategory;
}

interface FormState {
  title: string;
  description: string;
  image: string;
  link: string;
  technologies: Technology[];
  display_order: number;
  is_active: boolean;
  featured: boolean;
  category: ProjectCategory;
  images: string[];
}

interface ProjectFormProps {
  project: Project | null;
  onSave: (data: Omit<Project, 'id'>) => Promise<{ id: number }>;
  onClose: () => void;
}

const ICON_OPTIONS = [
  // Languages
  { label: 'Java', value: 'fab fa-java' },
  { label: 'Python', value: 'fab fa-python' },
  { label: 'JavaScript', value: 'fab fa-js' },
  { label: 'TypeScript', value: 'fab fa-js' },
  { label: 'PHP', value: 'fab fa-php' },
  { label: 'Swift', value: 'fab fa-swift' },
  { label: 'Rust', value: 'fas fa-cog' },
  { label: 'Go', value: 'fas fa-code' },
  { label: 'C / C++', value: 'fas fa-code' },
  { label: 'C#', value: 'fas fa-code' },
  // Frontend
  { label: 'React', value: 'fab fa-react' },
  { label: 'Next.js', value: 'fab fa-react' },
  { label: 'Vue.js', value: 'fab fa-vuejs' },
  { label: 'Angular', value: 'fab fa-angular' },
  { label: 'HTML', value: 'fab fa-html5' },
  { label: 'CSS', value: 'fab fa-css3-alt' },
  { label: 'Sass', value: 'fab fa-sass' },
  { label: 'Tailwind CSS', value: 'fab fa-css3-alt' },
  { label: 'Bootstrap', value: 'fab fa-bootstrap' },
  // Backend / APIs
  { label: 'Spring Boot', value: 'fab fa-java' },
  { label: 'FastAPI', value: 'fab fa-python' },
  { label: 'Node.js', value: 'fab fa-node-js' },
  { label: 'Express', value: 'fab fa-node-js' },
  { label: 'Django', value: 'fab fa-python' },
  { label: 'Flask', value: 'fab fa-python' },
  { label: 'Laravel', value: 'fab fa-laravel' },
  { label: 'GraphQL', value: 'fas fa-project-diagram' },
  { label: 'REST API', value: 'fas fa-exchange-alt' },
  { label: 'WebSockets', value: 'fas fa-plug' },
  // Databases
  { label: 'MySQL', value: 'fas fa-database' },
  { label: 'PostgreSQL', value: 'fas fa-database' },
  { label: 'MongoDB', value: 'fas fa-leaf' },
  { label: 'Redis', value: 'fas fa-database' },
  { label: 'SQLite', value: 'fas fa-database' },
  { label: 'TimescaleDB', value: 'fas fa-database' },
  { label: 'Elasticsearch', value: 'fas fa-search' },
  // DevOps / Cloud
  { label: 'Docker', value: 'fab fa-docker' },
  { label: 'Kubernetes', value: 'fas fa-dharmachakra' },
  { label: 'Google Cloud', value: 'fab fa-google' },
  { label: 'AWS', value: 'fab fa-aws' },
  { label: 'Azure', value: 'fab fa-microsoft' },
  { label: 'Linux', value: 'fab fa-linux' },
  { label: 'Nginx', value: 'fas fa-server' },
  { label: 'GitHub Actions', value: 'fab fa-github' },
  { label: 'CI/CD', value: 'fas fa-infinity' },
  // Tools & Monitoring
  { label: 'GitHub', value: 'fab fa-github' },
  { label: 'GitLab', value: 'fab fa-gitlab' },
  { label: 'Bitbucket', value: 'fab fa-bitbucket' },
  { label: 'Grafana', value: 'fas fa-chart-bar' },
  { label: 'Airflow', value: 'fas fa-wind' },
  { label: 'Nextcloud', value: 'fas fa-cloud' },
  { label: 'Terraform', value: 'fas fa-layer-group' },
  { label: 'Ansible', value: 'fas fa-robot' },
  // Messaging / AI
  { label: 'WhatsApp API', value: 'fab fa-whatsapp' },
  { label: 'Telegram API', value: 'fab fa-telegram' },
  { label: 'Slack API', value: 'fab fa-slack' },
  { label: 'SQLAlchemy', value: 'fas fa-database' },
  { label: 'Pandas', value: 'fab fa-python' },
  { label: 'Celery', value: 'fas fa-tasks' },
  { label: 'RabbitMQ', value: 'fas fa-exchange-alt' },
  // Generic
  { label: 'Cloud', value: 'fas fa-cloud' },
  { label: 'Server', value: 'fas fa-server' },
  { label: 'Code', value: 'fas fa-code' },
  { label: 'Chart', value: 'fas fa-chart-bar' },
  { label: 'Cogs / Settings', value: 'fas fa-cogs' },
  { label: 'Mobile', value: 'fas fa-mobile-alt' },
  { label: 'Security', value: 'fas fa-shield-alt' },
];

const EMPTY_FORM: FormState = {
  title: '',
  description: '',
  image: '',
  link: '',
  technologies: [],
  display_order: 0,
  is_active: true,
  featured: false,
  category: 'Web App',
  images: [],
};

export default function ProjectForm({ project, onSave, onClose }: ProjectFormProps) {
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (project) {
      setForm({
        title: project.title,
        description: project.description,
        image: project.image,
        link: project.link,
        technologies: project.technologies,
        display_order: project.display_order,
        is_active: project.is_active ?? true,
        featured: project.featured ?? false,
        category: project.category ?? 'Web App',
        images: project.images?.length
          ? project.images
          : project.image
            ? [project.image]
            : [],
      });
    } else {
      setForm(EMPTY_FORM);
    }
  }, [project]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  async function handleFilesUpload(files: FileList) {
    const available = 8 - form.images.length;
    if (available <= 0) return;
    const toUpload = Array.from(files).slice(0, available);
    setUploading(true);
    setUploadError('');
    const newUrls: string[] = [];
    try {
      for (const file of toUpload) {
        if (file.size > 10 * 1024 * 1024) {
          setUploadError(`"${file.name}" supera el límite de 10 MB`);
          continue;
        }
        const fd = new FormData();
        fd.append('file', file);
        const res = await fetch('/api/admin/upload', { method: 'POST', body: fd });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error ?? 'Upload failed');
        newUrls.push(data.url);
      }
      setForm((f) => ({ ...f, images: [...f.images, ...newUrls] }));
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Error al subir imagen');
    } finally {
      setUploading(false);
    }
  }

  function removeImage(index: number) {
    setForm((f) => ({ ...f, images: f.images.filter((_, i) => i !== index) }));
  }

  function addTechnology() {
    setForm((f) => ({
      ...f,
      technologies: [...f.technologies, { name: '', icon: 'fab fa-java' }],
    }));
  }

  function updateTechnology(index: number, field: keyof Technology, value: string) {
    setForm((f) => ({
      ...f,
      technologies: f.technologies.map((t, i) => (i === index ? { ...t, [field]: value } : t)),
    }));
  }

  function removeTechnology(index: number) {
    setForm((f) => ({
      ...f,
      technologies: f.technologies.filter((_, i) => i !== index),
    }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const { images, ...rest } = form;
      const { id } = await onSave({ ...rest, image: images[0] ?? '' });

      // Sync images: replace all existing with current list
      await fetch('/api/admin/project-images', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ project_id: id }),
      });
      for (let i = 0; i < images.length; i++) {
        await fetch('/api/admin/project-images', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ project_id: id, url: images[i], display_order: i }),
        });
      }

      onClose();
    } catch {
      // error already surfaced by onSave (toast in parent)
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      {/* Overlay */}
      <div className="fixed inset-0 bg-slate-950/60 z-40" onClick={onClose} />

      {/* Slide-over panel */}
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
        className="fixed right-0 top-0 h-full w-full max-w-lg bg-slate-800 z-50 shadow-2xl border-l border-slate-700 flex flex-col"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-700 flex-shrink-0">
          <h3 className="text-slate-100 font-semibold text-lg">
            {project ? 'Editar Proyecto' : 'Nuevo Proyecto'}
          </h3>
          <button onClick={onClose} className="text-slate-400 hover:text-white text-2xl leading-none">
            ×
          </button>
        </div>

        {/* Form */}
        <form id="project-form" onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-5">

          {/* Título */}
          <div>
            <label className="block text-slate-300 text-sm font-medium mb-1">Título *</label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
              required
              className="w-full bg-slate-900 border border-slate-700 text-white rounded-xl px-4 py-2.5 focus:outline-none focus:border-cyan-500 transition-colors text-sm"
            />
          </div>

          {/* Descripción */}
          <div>
            <label className="block text-slate-300 text-sm font-medium mb-1">Descripción *</label>
            <textarea
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              required
              rows={5}
              className="w-full bg-slate-900 border border-slate-700 text-white rounded-xl px-4 py-2.5 focus:outline-none focus:border-cyan-500 transition-colors text-sm resize-none"
            />
          </div>

          {/* Imágenes */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-slate-300 text-sm font-medium">
                Imágenes <span className="text-slate-500">(opcional)</span>
              </label>
              <label
                className={`cursor-pointer text-xs px-3 py-1 bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 rounded-lg transition-colors ${
                  form.images.length >= 8 || uploading
                    ? 'opacity-40 cursor-not-allowed'
                    : 'hover:bg-cyan-500/20'
                }`}
              >
                + Agregar
                <input
                  type="file"
                  accept="image/jpeg,image/jpg,image/png,image/webp,image/gif"
                  multiple
                  className="hidden"
                  disabled={form.images.length >= 8 || uploading}
                  onChange={(e) => e.target.files && handleFilesUpload(e.target.files)}
                />
              </label>
            </div>

            {uploading && (
              <div className="flex items-center gap-2 text-cyan-400 text-xs mb-2">
                <span className="w-3 h-3 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" />
                Subiendo...
              </div>
            )}

            {uploadError && <p className="text-red-400 text-xs mb-2">{uploadError}</p>}

            {form.images.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {form.images.map((url, i) => (
                  <div key={`${url}-${i}`} className="relative">
                    <div className="w-20 h-20 rounded-xl overflow-hidden border border-slate-700 bg-slate-900">
                      <img src={url} alt="" className="w-full h-full object-cover" />
                    </div>
                    <button
                      type="button"
                      onClick={() => removeImage(i)}
                      className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-red-500 hover:bg-red-400 rounded-full flex items-center justify-center text-white text-xs transition-colors leading-none"
                    >
                      ×
                    </button>
                    {i === 0 && (
                      <div className="absolute bottom-1 left-0 right-0 flex justify-center">
                        <span className="text-[9px] bg-cyan-500/80 text-white rounded px-1 leading-4">
                          Principal
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-slate-600 text-xs">Sin imágenes — haz click en + Agregar</p>
            )}

            <p className="text-slate-600 text-xs mt-2">
              {form.images.length}/8 imágenes · JPG, PNG, WEBP, GIF · máx 10 MB cada una
            </p>
          </div>

          {/* Link */}
          <div>
            <label className="block text-slate-300 text-sm font-medium mb-1">
              Link <span className="text-slate-500">(opcional)</span>
            </label>
            <input
              type="text"
              value={form.link}
              onChange={(e) => setForm((f) => ({ ...f, link: e.target.value }))}
              placeholder="https://... o dejar vacío"
              className="w-full bg-slate-900 border border-slate-700 text-white rounded-xl px-4 py-2.5 focus:outline-none focus:border-cyan-500 transition-colors text-sm"
            />
          </div>

          {/* Tecnologías */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-slate-300 text-sm font-medium">Tecnologías</label>
              <button
                type="button"
                onClick={addTechnology}
                className="text-xs px-3 py-1 bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 rounded-lg hover:bg-cyan-500/20 transition-colors"
              >
                + Agregar
              </button>
            </div>
            <div className="space-y-2">
              {form.technologies.map((tech, index) => (
                <div key={index} className="flex gap-2 items-center">
                  <input
                    type="text"
                    value={tech.name}
                    onChange={(e) => updateTechnology(index, 'name', e.target.value)}
                    placeholder="Nombre"
                    className="flex-1 bg-slate-900 border border-slate-700 text-white rounded-xl px-3 py-2 focus:outline-none focus:border-cyan-500 transition-colors text-xs"
                  />
                  <select
                    value={tech.icon}
                    onChange={(e) => updateTechnology(index, 'icon', e.target.value)}
                    className="flex-1 bg-slate-900 border border-slate-700 text-white rounded-xl px-3 py-2 focus:outline-none focus:border-cyan-500 transition-colors text-xs"
                  >
                    {ICON_OPTIONS.map((opt) => (
                      <option key={opt.label} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => removeTechnology(index)}
                    className="text-red-400 hover:text-red-300 text-lg leading-none px-1"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Categoría */}
          <div>
            <label className="block text-slate-300 text-sm font-medium mb-1">Categoría</label>
            <select
              value={form.category}
              onChange={(e) => setForm((f) => ({ ...f, category: e.target.value as ProjectCategory }))}
              className="w-full bg-slate-900 border border-slate-700 text-white rounded-xl px-4 py-2.5 focus:outline-none focus:border-cyan-500 transition-colors text-sm"
            >
              <option value="Web App">Web App</option>
              <option value="Backend">Backend</option>
              <option value="DevOps">DevOps</option>
              <option value="Automation">Automation</option>
              <option value="Alura">Alura</option>
            </select>
          </div>

          {/* Destacado */}
          <div>
            <label className="block text-slate-300 text-sm font-medium mb-2">Proyecto destacado</label>
            <button
              type="button"
              onClick={() => setForm((f) => ({ ...f, featured: !f.featured }))}
              className={`flex items-center gap-3 w-full p-3 rounded-xl border transition-all ${
                form.featured
                  ? 'bg-cyan-500/10 border-cyan-500/50 text-cyan-400'
                  : 'bg-slate-900 border-slate-700 text-slate-400 hover:border-slate-500'
              }`}
            >
              <div className={`relative w-10 h-5 rounded-full transition-colors flex-shrink-0 ${form.featured ? 'bg-cyan-500' : 'bg-slate-700'}`}>
                <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${form.featured ? 'translate-x-5' : 'translate-x-0.5'}`} />
              </div>
              <div className="flex-1 text-left">
                <div className="text-sm font-medium">
                  {form.featured ? '⭐ Proyecto destacado' : 'Sin destacar'}
                </div>
                <div className="text-xs text-slate-500 mt-0.5">
                  {form.featured
                    ? 'Aparecerá como hero en la sección de proyectos'
                    : 'Se mostrará en la grilla normal de proyectos'}
                </div>
              </div>
            </button>
          </div>

          {/* Orden */}
          <div>
            <label className="block text-slate-300 text-sm font-medium mb-1">Orden de display</label>
            <input
              type="number"
              value={form.display_order}
              onChange={(e) => setForm((f) => ({ ...f, display_order: parseInt(e.target.value) || 0 }))}
              className="w-full bg-slate-900 border border-slate-700 text-white rounded-xl px-4 py-2.5 focus:outline-none focus:border-cyan-500 transition-colors text-sm"
            />
          </div>
        </form>

        {/* Footer */}
        <div className="p-6 border-t border-slate-700 flex gap-3 flex-shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 px-4 py-2.5 text-sm font-medium text-slate-400 border border-slate-600 rounded-xl hover:bg-slate-700 transition-colors"
          >
            Cancelar
          </button>
          <button
            type="submit"
            form="project-form"
            disabled={saving}
            className="flex-1 px-4 py-2.5 text-sm font-medium bg-cyan-500 text-slate-900 rounded-xl hover:bg-cyan-400 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {saving && (
              <span className="w-3 h-3 border-2 border-slate-900 border-t-transparent rounded-full animate-spin" />
            )}
            Guardar
          </button>
        </div>
      </motion.div>
    </>
  );
}
