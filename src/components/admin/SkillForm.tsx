'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface Category {
  id: number;
  name: string;
}

interface Skill {
  id?: number;
  category_id: number;
  name: string;
  icon: string;
  level: 'Advanced' | 'Intermediate' | 'Beginner';
  display_order: number;
}

interface SkillFormProps {
  skill: Skill | null;
  categories: Category[];
  defaultCategoryId?: number;
  onSave: (data: Omit<Skill, 'id'>) => Promise<void>;
  onClose: () => void;
}

const LEVELS = ['Advanced', 'Intermediate', 'Beginner'] as const;

export default function SkillForm({ skill, categories, defaultCategoryId, onSave, onClose }: SkillFormProps) {
  const [form, setForm] = useState<Omit<Skill, 'id'>>({
    category_id: defaultCategoryId ?? (categories[0]?.id ?? 0),
    name: '',
    icon: 'fa-brands fa-java',
    level: 'Intermediate',
    display_order: 0,
  });
  const [saving, setSaving] = useState(false);
  const [iconPreview, setIconPreview] = useState('fa-brands fa-java');

  useEffect(() => {
    if (skill) {
      setForm({
        category_id: skill.category_id,
        name: skill.name,
        icon: skill.icon,
        level: skill.level,
        display_order: skill.display_order,
      });
      setIconPreview(skill.icon);
    }
  }, [skill]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      await onSave(form);
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <div className="fixed inset-0 bg-slate-950/60 z-40" onClick={onClose} />
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
        className="fixed right-0 top-0 h-full w-full max-w-md bg-slate-800 z-50 shadow-2xl border-l border-slate-700 flex flex-col"
      >
        <div className="flex items-center justify-between p-6 border-b border-slate-700 flex-shrink-0">
          <h3 className="text-slate-100 font-semibold text-lg">
            {skill ? 'Editar Skill' : 'Nuevo Skill'}
          </h3>
          <button onClick={onClose} className="text-slate-400 hover:text-white text-2xl leading-none">×</button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-5">
          {/* Categoría */}
          <div>
            <label className="block text-slate-300 text-sm font-medium mb-1">Categoría *</label>
            <select
              value={form.category_id}
              onChange={(e) => setForm((f) => ({ ...f, category_id: parseInt(e.target.value) }))}
              required
              className="w-full bg-slate-900 border border-slate-700 text-white rounded-xl px-4 py-2.5 focus:outline-none focus:border-cyan-500 text-sm"
            >
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>

          {/* Nombre */}
          <div>
            <label className="block text-slate-300 text-sm font-medium mb-1">Nombre *</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              required
              className="w-full bg-slate-900 border border-slate-700 text-white rounded-xl px-4 py-2.5 focus:outline-none focus:border-cyan-500 text-sm"
            />
          </div>

          {/* Ícono */}
          <div>
            <label className="block text-slate-300 text-sm font-medium mb-1">Clase del ícono *</label>
            <div className="flex gap-2 items-center">
              <input
                type="text"
                value={form.icon}
                onChange={(e) => { setForm((f) => ({ ...f, icon: e.target.value })); setIconPreview(e.target.value); }}
                placeholder="fa-brands fa-java"
                required
                className="flex-1 bg-slate-900 border border-slate-700 text-white rounded-xl px-4 py-2.5 focus:outline-none focus:border-cyan-500 text-sm"
              />
              <div className="w-10 h-10 bg-slate-900 border border-slate-700 rounded-xl flex items-center justify-center">
                <i className={`${iconPreview} text-cyan-400 text-lg`} />
              </div>
            </div>
            <p className="text-slate-500 text-xs mt-1">Ej: fa-brands fa-python, fa-solid fa-database</p>
          </div>

          {/* Nivel */}
          <div>
            <label className="block text-slate-300 text-sm font-medium mb-1">Nivel *</label>
            <select
              value={form.level}
              onChange={(e) => setForm((f) => ({ ...f, level: e.target.value as typeof form.level }))}
              required
              className="w-full bg-slate-900 border border-slate-700 text-white rounded-xl px-4 py-2.5 focus:outline-none focus:border-cyan-500 text-sm"
            >
              {LEVELS.map((l) => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>
          </div>

          {/* Orden */}
          <div>
            <label className="block text-slate-300 text-sm font-medium mb-1">Orden</label>
            <input
              type="number"
              value={form.display_order}
              onChange={(e) => setForm((f) => ({ ...f, display_order: parseInt(e.target.value) || 0 }))}
              className="w-full bg-slate-900 border border-slate-700 text-white rounded-xl px-4 py-2.5 focus:outline-none focus:border-cyan-500 text-sm"
            />
          </div>
        </form>

        <div className="p-6 border-t border-slate-700 flex gap-3 flex-shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 px-4 py-2.5 text-sm font-medium text-slate-400 border border-slate-600 rounded-xl hover:bg-slate-700 transition-colors"
          >
            Cancelar
          </button>
          <button
            onClick={handleSubmit}
            disabled={saving}
            className="flex-1 px-4 py-2.5 text-sm font-medium bg-cyan-500 text-slate-900 rounded-xl hover:bg-cyan-400 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {saving && <span className="w-3 h-3 border-2 border-slate-900 border-t-transparent rounded-full animate-spin" />}
            Guardar
          </button>
        </div>
      </motion.div>
    </>
  );
}
