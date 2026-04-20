'use client';

import { useState, useEffect, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import ConfirmDialog from '@/components/admin/ConfirmDialog';
import SkillForm from '@/components/admin/SkillForm';

interface Skill {
  id: number;
  category_id: number;
  name: string;
  icon: string;
  level: 'Advanced' | 'Intermediate' | 'Beginner';
  display_order: number;
  is_active?: boolean;
}

interface Category {
  id: number;
  name: string;
  display_order: number;
  is_active: boolean;
  skills: Skill[];
}

const LEVEL_COLORS = {
  Advanced: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  Intermediate: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  Beginner: 'bg-slate-600/50 text-slate-300 border-slate-500/30',
};

function toast(message: string, type: 'success' | 'error') {
  const fn = (window as { __adminToast?: (m: string, t: 'success' | 'error') => void }).__adminToast;
  if (fn) fn(message, type);
}

export default function SkillsAdminPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);

  // Category form
  const [catFormOpen, setCatFormOpen] = useState(false);
  const [editingCat, setEditingCat] = useState<Category | null>(null);
  const [catName, setCatName] = useState('');
  const [savingCat, setSavingCat] = useState(false);
  const [deleteTargetCat, setDeleteTargetCat] = useState<Category | null>(null);
  const [deletingCat, setDeletingCat] = useState(false);

  // Skill form
  const [skillFormOpen, setSkillFormOpen] = useState(false);
  const [editingSkill, setEditingSkill] = useState<Skill | null>(null);
  const [deleteTargetSkill, setDeleteTargetSkill] = useState<Skill | null>(null);
  const [deletingSkill, setDeletingSkill] = useState(false);

  const loadCategories = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/skills');
      const data = await res.json();
      setCategories(data);
      if (selectedCategory) {
        const updated = data.find((c: Category) => c.id === selectedCategory.id);
        setSelectedCategory(updated ?? null);
      }
    } catch {
      toast('Error cargando skills', 'error');
    } finally {
      setLoading(false);
    }
  }, [selectedCategory]);

  useEffect(() => { loadCategories(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  async function saveCat(e: React.FormEvent) {
    e.preventDefault();
    setSavingCat(true);
    const url = editingCat ? `/api/admin/skills/${editingCat.id}` : '/api/admin/skills';
    const method = editingCat ? 'PUT' : 'POST';
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: catName, display_order: editingCat?.display_order ?? 0 }),
    });
    if (res.ok) {
      toast(editingCat ? 'Categoría actualizada' : 'Categoría creada', 'success');
      setCatFormOpen(false);
      setEditingCat(null);
      setCatName('');
      loadCategories();
    } else {
      toast('Error guardando categoría', 'error');
    }
    setSavingCat(false);
  }

  async function deleteCat() {
    if (!deleteTargetCat) return;
    setDeletingCat(true);
    const res = await fetch(`/api/admin/skills/${deleteTargetCat.id}`, { method: 'DELETE' });
    if (res.ok) {
      toast('Categoría eliminada', 'success');
      if (selectedCategory?.id === deleteTargetCat.id) setSelectedCategory(null);
    } else {
      toast('Error eliminando categoría', 'error');
    }
    setDeletingCat(false);
    setDeleteTargetCat(null);
    loadCategories();
  }

  async function saveSkill(formData: Omit<Skill, 'id'>) {
    const url = editingSkill
      ? `/api/admin/skills/items/${editingSkill.id}`
      : '/api/admin/skills/items';
    const method = editingSkill ? 'PUT' : 'POST';
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });
    if (res.ok) {
      toast(editingSkill ? 'Skill actualizado' : 'Skill creado', 'success');
      setSkillFormOpen(false);
      setEditingSkill(null);
      loadCategories();
    } else {
      toast('Error guardando skill', 'error');
      throw new Error('Save failed');
    }
  }

  async function deleteSkill() {
    if (!deleteTargetSkill) return;
    setDeletingSkill(true);
    const res = await fetch(`/api/admin/skills/items/${deleteTargetSkill.id}`, { method: 'DELETE' });
    if (res.ok) {
      toast('Skill eliminado', 'success');
    } else {
      toast('Error eliminando skill', 'error');
    }
    setDeletingSkill(false);
    setDeleteTargetSkill(null);
    loadCategories();
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-slate-100">Skills</h1>
        <button
          onClick={() => { setEditingCat(null); setCatName(''); setCatFormOpen(true); }}
          className="px-4 py-2 text-sm font-medium bg-cyan-500 text-slate-900 rounded-xl hover:bg-cyan-400 transition-colors"
        >
          + Nueva Categoría
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Categories panel */}
        <div>
          <h2 className="text-slate-300 font-semibold text-sm uppercase tracking-wide mb-3">Categorías</h2>
          {loading ? (
            <div className="space-y-2">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-14 bg-slate-800 rounded-xl animate-pulse border border-slate-700" />
              ))}
            </div>
          ) : (
            <div className="space-y-2">
              {categories.map((cat) => (
                <div
                  key={cat.id}
                  className={`rounded-xl border transition-all cursor-pointer ${
                    selectedCategory?.id === cat.id
                      ? 'bg-cyan-500/10 border-cyan-500/40'
                      : 'bg-slate-800 border-slate-700 hover:border-slate-600'
                  }`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  <div className="flex items-center justify-between px-4 py-3">
                    <div>
                      <span className="text-slate-100 font-medium text-sm">{cat.name}</span>
                      <span className="text-slate-500 text-xs ml-2">({cat.skills?.length ?? 0} skills)</span>
                    </div>
                    <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
                      <button
                        onClick={() => { setEditingCat(cat); setCatName(cat.name); setCatFormOpen(true); }}
                        className="px-2 py-1 text-xs text-cyan-400 border border-cyan-500/30 rounded-lg hover:bg-cyan-500/10 transition-colors"
                      >
                        Editar
                      </button>
                      <button
                        onClick={() => setDeleteTargetCat(cat)}
                        className="px-2 py-1 text-xs text-red-400 border border-red-500/30 rounded-lg hover:bg-red-500/10 transition-colors"
                      >
                        Eliminar
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Skills panel */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-slate-300 font-semibold text-sm uppercase tracking-wide">
              {selectedCategory ? `Skills: ${selectedCategory.name}` : 'Skills'}
            </h2>
            {selectedCategory && (
              <button
                onClick={() => { setEditingSkill(null); setSkillFormOpen(true); }}
                className="px-3 py-1.5 text-xs font-medium bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 rounded-xl hover:bg-cyan-500/20 transition-colors"
              >
                + Nuevo Skill
              </button>
            )}
          </div>

          {!selectedCategory ? (
            <div className="rounded-xl border border-slate-700 bg-slate-800/50 p-8 text-center text-slate-500 text-sm">
              Selecciona una categoría para ver sus skills
            </div>
          ) : (
            <div className="space-y-2">
              {(selectedCategory.skills ?? []).map((skill) => (
                <div key={skill.id} className="bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <i className={`${skill.icon} text-cyan-400 text-base w-5 text-center`} />
                    <div>
                      <span className="text-slate-200 text-sm font-medium">{skill.name}</span>
                      <span className={`ml-2 text-xs px-2 py-0.5 rounded-full border ${LEVEL_COLORS[skill.level]}`}>
                        {skill.level}
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => { setEditingSkill(skill); setSkillFormOpen(true); }}
                      className="px-2 py-1 text-xs text-cyan-400 border border-cyan-500/30 rounded-lg hover:bg-cyan-500/10 transition-colors"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => setDeleteTargetSkill(skill)}
                      className="px-2 py-1 text-xs text-red-400 border border-red-500/30 rounded-lg hover:bg-red-500/10 transition-colors"
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
              ))}
              {(selectedCategory.skills ?? []).length === 0 && (
                <div className="rounded-xl border border-slate-700 bg-slate-800/50 p-6 text-center text-slate-500 text-sm">
                  No hay skills en esta categoría
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Category form modal */}
      {catFormOpen && (
        <>
          <div className="fixed inset-0 bg-slate-950/70 z-40" onClick={() => setCatFormOpen(false)} />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <form
              onSubmit={saveCat}
              className="bg-slate-800 rounded-2xl p-6 w-full max-w-sm border border-slate-700 shadow-2xl"
            >
              <h3 className="text-slate-100 font-semibold text-lg mb-4">
                {editingCat ? 'Editar Categoría' : 'Nueva Categoría'}
              </h3>
              <input
                type="text"
                value={catName}
                onChange={(e) => setCatName(e.target.value)}
                placeholder="Nombre de la categoría"
                required
                autoFocus
                className="w-full bg-slate-900 border border-slate-700 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-cyan-500 text-sm mb-4"
              />
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => { setCatFormOpen(false); setEditingCat(null); setCatName(''); }}
                  className="flex-1 px-4 py-2.5 text-sm font-medium text-slate-400 border border-slate-600 rounded-xl hover:bg-slate-700 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={savingCat}
                  className="flex-1 px-4 py-2.5 text-sm font-medium bg-cyan-500 text-slate-900 rounded-xl hover:bg-cyan-400 transition-colors disabled:opacity-50"
                >
                  Guardar
                </button>
              </div>
            </form>
          </div>
        </>
      )}

      {/* Skill slide-over */}
      <AnimatePresence>
        {skillFormOpen && (
          <SkillForm
            skill={editingSkill}
            categories={categories}
            defaultCategoryId={selectedCategory?.id}
            onSave={saveSkill}
            onClose={() => { setSkillFormOpen(false); setEditingSkill(null); }}
          />
        )}
      </AnimatePresence>

      <ConfirmDialog
        isOpen={!!deleteTargetCat}
        title="Eliminar categoría"
        message={`¿Eliminar la categoría "${deleteTargetCat?.name}" y todos sus skills? Esta acción no se puede deshacer.`}
        onConfirm={deleteCat}
        onCancel={() => setDeleteTargetCat(null)}
        loading={deletingCat}
      />

      <ConfirmDialog
        isOpen={!!deleteTargetSkill}
        title="Eliminar skill"
        message={`¿Eliminar el skill "${deleteTargetSkill?.name}"? Esta acción no se puede deshacer.`}
        onConfirm={deleteSkill}
        onCancel={() => setDeleteTargetSkill(null)}
        loading={deletingSkill}
      />
    </div>
  );
}
