'use client';

import { useState } from 'react';

interface Paragraph {
  id: number;
  paragraph_index: number;
  content: string;
  is_active: boolean;
}

interface AboutEditorProps {
  paragraphs: Paragraph[];
  onUpdate: (id: number, content: string) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
  onAdd: (content: string) => Promise<void>;
}

export default function AboutEditor({ paragraphs, onUpdate, onDelete, onAdd }: AboutEditorProps) {
  const [drafts, setDrafts] = useState<Record<number, string>>({});
  const [saving, setSaving] = useState<Record<number, boolean>>({});
  const [newParagraph, setNewParagraph] = useState('');
  const [addingNew, setAddingNew] = useState(false);

  function getDraft(p: Paragraph) {
    return drafts[p.id] !== undefined ? drafts[p.id] : p.content;
  }

  function setDraft(id: number, value: string) {
    setDrafts((d) => ({ ...d, [id]: value }));
  }

  async function handleSave(p: Paragraph) {
    setSaving((s) => ({ ...s, [p.id]: true }));
    try {
      await onUpdate(p.id, getDraft(p));
      setDrafts((d) => { const nd = { ...d }; delete nd[p.id]; return nd; });
    } finally {
      setSaving((s) => ({ ...s, [p.id]: false }));
    }
  }

  async function handleAdd() {
    if (!newParagraph.trim()) return;
    setAddingNew(true);
    try {
      await onAdd(newParagraph);
      setNewParagraph('');
    } finally {
      setAddingNew(false);
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Editor column */}
      <div className="space-y-4">
        <h2 className="text-slate-300 font-semibold text-sm uppercase tracking-wide">Párrafos</h2>

        {paragraphs.map((p, index) => {
          const draft = getDraft(p);
          const isDirty = draft !== p.content;
          const charCount = draft.length;

          return (
            <div key={p.id} className="bg-slate-800 border border-slate-700 rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-slate-400 text-xs font-medium">Párrafo {index + 1}</span>
                <div className="flex items-center gap-2">
                  <span className="text-slate-500 text-xs">{charCount} chars</span>
                  <button
                    onClick={() => onDelete(p.id)}
                    className="text-xs text-red-400 border border-red-500/30 px-2 py-0.5 rounded-lg hover:bg-red-500/10 transition-colors"
                  >
                    Eliminar
                  </button>
                </div>
              </div>
              <textarea
                value={draft}
                onChange={(e) => setDraft(p.id, e.target.value)}
                rows={5}
                className="w-full bg-slate-900 border border-slate-700 text-white rounded-xl px-4 py-2.5 focus:outline-none focus:border-cyan-500 text-sm resize-none transition-colors"
              />
              {isDirty && (
                <button
                  onClick={() => handleSave(p)}
                  disabled={saving[p.id]}
                  className="mt-2 w-full px-4 py-2 text-xs font-medium bg-cyan-500 text-slate-900 rounded-xl hover:bg-cyan-400 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {saving[p.id] && (
                    <span className="w-3 h-3 border-2 border-slate-900 border-t-transparent rounded-full animate-spin" />
                  )}
                  Guardar cambios
                </button>
              )}
            </div>
          );
        })}

        {/* Add new paragraph */}
        <div className="bg-slate-800 border border-dashed border-slate-600 rounded-xl p-4">
          <h3 className="text-slate-400 text-sm font-medium mb-2">Agregar párrafo</h3>
          <textarea
            value={newParagraph}
            onChange={(e) => setNewParagraph(e.target.value)}
            rows={4}
            placeholder="Escribe el nuevo párrafo..."
            className="w-full bg-slate-900 border border-slate-700 text-white rounded-xl px-4 py-2.5 focus:outline-none focus:border-cyan-500 text-sm resize-none"
          />
          <button
            onClick={handleAdd}
            disabled={addingNew || !newParagraph.trim()}
            className="mt-2 w-full px-4 py-2 text-xs font-medium bg-emerald-600 text-white rounded-xl hover:bg-emerald-500 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {addingNew && (
              <span className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
            )}
            + Agregar párrafo
          </button>
        </div>
      </div>

      {/* Preview column */}
      <div>
        <h2 className="text-slate-300 font-semibold text-sm uppercase tracking-wide mb-3">Preview</h2>
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-5 space-y-4">

          {/* Mini header */}
          <div className="border-b border-slate-700 pb-4">
            <div className="text-xs text-cyan-400 font-semibold uppercase tracking-widest mb-1">Sobre mí</div>
            <div className="text-white font-bold text-base">Ingeniero Eléctrico &amp; Full Stack Developer</div>
          </div>

          {/* Bio paragraphs preview */}
          <div className="space-y-3">
            {paragraphs.map((p, index) => (
              <div key={p.id} className="bg-slate-900/60 rounded-xl p-3">
                <div className="text-slate-500 text-xs mb-1 uppercase tracking-wide">Párrafo {index + 1}</div>
                <p className="text-slate-300 text-xs leading-relaxed line-clamp-3">
                  {getDraft(p) || <span className="text-slate-600 italic">(vacío)</span>}
                </p>
              </div>
            ))}
            {newParagraph && (
              <div className="bg-cyan-900/20 border border-cyan-500/20 rounded-xl p-3">
                <div className="text-cyan-400 text-xs mb-1 uppercase tracking-wide">Nuevo párrafo</div>
                <p className="text-slate-300 text-xs leading-relaxed line-clamp-3">{newParagraph}</p>
              </div>
            )}
            {paragraphs.length === 0 && !newParagraph && (
              <p className="text-slate-600 text-sm text-center py-4">No hay párrafos</p>
            )}
          </div>

          {/* Note */}
          <p className="text-slate-600 text-xs border-t border-slate-700 pt-3">
            Los párrafos aparecen colapsados en el portafolio. El visitante puede expandirlos haciendo click en &quot;Leer bio completa&quot;.
          </p>
        </div>
      </div>
    </div>
  );
}
