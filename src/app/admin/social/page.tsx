'use client';

import { useState, useEffect } from 'react';

interface SocialLink {
  label: string;
  icon: string;
  href: string;
}

const DEFAULT_SOCIALS: SocialLink[] = [
  { label: 'Email', icon: 'fa-solid fa-envelope', href: 'mailto:eduarhercules1999@gmail.com' },
  { label: 'LinkedIn', icon: 'fa-brands fa-linkedin', href: 'https://www.linkedin.com/in/edwar-h%C3%A9rcules-877897270' },
  { label: 'GitHub', icon: 'fa-brands fa-github', href: 'https://github.com/EdwarHercules' },
  { label: 'Instagram', icon: 'fa-brands fa-instagram', href: 'https://instagram.com/edwar.hercules' },
  { label: 'WhatsApp', icon: 'fa-brands fa-whatsapp', href: 'https://wa.me/50488564756' },
];

const ICON_SUGGESTIONS = [
  'fa-solid fa-envelope',
  'fa-brands fa-linkedin',
  'fa-brands fa-github',
  'fa-brands fa-instagram',
  'fa-brands fa-whatsapp',
  'fa-brands fa-twitter',
  'fa-brands fa-x-twitter',
  'fa-brands fa-youtube',
  'fa-brands fa-tiktok',
  'fa-brands fa-telegram',
  'fa-brands fa-discord',
  'fa-brands fa-facebook',
  'fa-solid fa-globe',
  'fa-solid fa-phone',
];

function showAdminToast(msg: string, type: 'success' | 'error') {
  const fn = (window as { __adminToast?: (m: string, t: 'success' | 'error') => void }).__adminToast;
  if (fn) fn(msg, type);
}

export default function SocialLinksPage() {
  const [links, setLinks] = useState<SocialLink[]>([]);
  const [fetched, setFetched] = useState(false);
  const [saving, setSaving] = useState(false);

  // New link form
  const [newLabel, setNewLabel] = useState('');
  const [newIcon, setNewIcon] = useState('fa-solid fa-globe');
  const [newHref, setNewHref] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  // Edit state
  const [editIndex, setEditIndex] = useState<number | null>(null);
  const [editLabel, setEditLabel] = useState('');
  const [editIcon, setEditIcon] = useState('');
  const [editHref, setEditHref] = useState('');

  useEffect(() => {
    fetch('/api/settings')
      .then(r => r.json())
      .then((data: Record<string, string>) => {
        try {
          if (data['social_links']) {
            const parsed = JSON.parse(data['social_links']) as SocialLink[];
            if (Array.isArray(parsed) && parsed.length > 0) {
              setLinks(parsed);
              setFetched(true);
              return;
            }
          }
        } catch {}
        setLinks(DEFAULT_SOCIALS);
        setFetched(true);
      })
      .catch(() => {
        setLinks(DEFAULT_SOCIALS);
        setFetched(true);
      });
  }, []);

  async function handleSave(updated: SocialLink[]) {
    setSaving(true);
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key: 'social_links', value: JSON.stringify(updated) }),
      });
      if (!res.ok) throw new Error('Failed');
      setLinks(updated);
      showAdminToast('Redes sociales guardadas', 'success');
    } catch {
      showAdminToast('Error al guardar', 'error');
    } finally {
      setSaving(false);
    }
  }

  function handleDelete(index: number) {
    const updated = links.filter((_, i) => i !== index);
    handleSave(updated);
  }

  function handleMoveUp(index: number) {
    if (index === 0) return;
    const updated = [...links];
    [updated[index - 1], updated[index]] = [updated[index], updated[index - 1]];
    handleSave(updated);
  }

  function handleMoveDown(index: number) {
    if (index === links.length - 1) return;
    const updated = [...links];
    [updated[index], updated[index + 1]] = [updated[index + 1], updated[index]];
    handleSave(updated);
  }

  function handleAddLink() {
    if (!newLabel.trim() || !newHref.trim()) return;
    const updated = [...links, { label: newLabel.trim(), icon: newIcon.trim(), href: newHref.trim() }];
    handleSave(updated);
    setNewLabel('');
    setNewIcon('fa-solid fa-globe');
    setNewHref('');
    setShowAddForm(false);
  }

  function startEdit(index: number) {
    setEditIndex(index);
    setEditLabel(links[index].label);
    setEditIcon(links[index].icon);
    setEditHref(links[index].href);
  }

  function handleEditSave(index: number) {
    if (!editLabel.trim() || !editHref.trim()) return;
    const updated = links.map((l, i) =>
      i === index ? { label: editLabel.trim(), icon: editIcon.trim(), href: editHref.trim() } : l
    );
    handleSave(updated);
    setEditIndex(null);
  }

  if (!fetched) {
    return (
      <div className="flex items-center justify-center h-64 text-slate-500 text-sm">
        Cargando…
      </div>
    );
  }

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-slate-100 mb-2">Redes Sociales</h1>
      <p className="text-slate-400 text-sm mb-8">
        Administra los enlaces de redes sociales que aparecen en el portafolio público.
        Los cambios se reflejan inmediatamente.
      </p>

      {/* Links list */}
      <div className="space-y-3 mb-6">
        {links.map((link, i) => (
          <div
            key={i}
            className="bg-slate-900 border border-slate-800 rounded-xl p-4"
          >
            {editIndex === i ? (
              /* Edit mode */
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-slate-400 text-xs uppercase tracking-wider block mb-1">Label</label>
                    <input
                      value={editLabel}
                      onChange={e => setEditLabel(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-slate-200 text-sm focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                  <div>
                    <label className="text-slate-400 text-xs uppercase tracking-wider block mb-1">
                      Ícono (Font Awesome)
                    </label>
                    <input
                      value={editIcon}
                      onChange={e => setEditIcon(e.target.value)}
                      list="icon-suggestions"
                      className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-slate-200 text-sm focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-slate-400 text-xs uppercase tracking-wider block mb-1">URL / Href</label>
                  <input
                    value={editHref}
                    onChange={e => setEditHref(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-slate-200 text-sm focus:outline-none focus:border-cyan-500"
                  />
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEditSave(i)}
                    disabled={saving}
                    className="px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-sm font-semibold transition-colors disabled:opacity-60"
                  >
                    Guardar
                  </button>
                  <button
                    onClick={() => setEditIndex(null)}
                    className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm transition-colors border border-slate-700"
                  >
                    Cancelar
                  </button>
                </div>
              </div>
            ) : (
              /* View mode */
              <div className="flex items-center gap-4">
                {/* Preview icon */}
                <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center flex-shrink-0">
                  <i className={`${link.icon} text-cyan-400`} />
                </div>
                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p className="text-slate-200 text-sm font-medium">{link.label}</p>
                  <p className="text-slate-500 text-xs truncate">{link.href}</p>
                  <p className="text-slate-600 text-xs font-mono">{link.icon}</p>
                </div>
                {/* Actions */}
                <div className="flex items-center gap-1 flex-shrink-0">
                  <button
                    onClick={() => handleMoveUp(i)}
                    disabled={i === 0 || saving}
                    className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 flex items-center justify-center transition-colors disabled:opacity-30"
                    title="Mover arriba"
                  >
                    <i className="fa-solid fa-chevron-up text-xs" />
                  </button>
                  <button
                    onClick={() => handleMoveDown(i)}
                    disabled={i === links.length - 1 || saving}
                    className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 flex items-center justify-center transition-colors disabled:opacity-30"
                    title="Mover abajo"
                  >
                    <i className="fa-solid fa-chevron-down text-xs" />
                  </button>
                  <button
                    onClick={() => startEdit(i)}
                    className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-cyan-500/10 text-slate-400 hover:text-cyan-400 flex items-center justify-center transition-colors"
                    title="Editar"
                  >
                    <i className="fa-solid fa-pen text-xs" />
                  </button>
                  <button
                    onClick={() => handleDelete(i)}
                    disabled={saving}
                    className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-red-500/10 text-slate-400 hover:text-red-400 flex items-center justify-center transition-colors disabled:opacity-60"
                    title="Eliminar"
                  >
                    <i className="fa-solid fa-trash text-xs" />
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}

        {links.length === 0 && (
          <div className="text-center py-8 text-slate-500 text-sm">
            No hay redes sociales configuradas.
          </div>
        )}
      </div>

      {/* Add new link */}
      {showAddForm ? (
        <div className="bg-slate-900 border border-cyan-500/30 rounded-xl p-4 space-y-3">
          <h3 className="text-slate-200 font-semibold text-sm">Nueva red social</h3>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-slate-400 text-xs uppercase tracking-wider block mb-1">Label</label>
              <input
                value={newLabel}
                onChange={e => setNewLabel(e.target.value)}
                placeholder="WhatsApp"
                className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-slate-200 text-sm focus:outline-none focus:border-cyan-500 placeholder-slate-600"
              />
            </div>
            <div>
              <label className="text-slate-400 text-xs uppercase tracking-wider block mb-1">
                Ícono Font Awesome
              </label>
              <input
                value={newIcon}
                onChange={e => setNewIcon(e.target.value)}
                list="icon-suggestions"
                placeholder="fa-brands fa-whatsapp"
                className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-slate-200 text-sm focus:outline-none focus:border-cyan-500 placeholder-slate-600"
              />
            </div>
          </div>
          <div>
            <label className="text-slate-400 text-xs uppercase tracking-wider block mb-1">
              URL / Href
            </label>
            <input
              value={newHref}
              onChange={e => setNewHref(e.target.value)}
              placeholder="https://wa.me/50488564756"
              className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-slate-200 text-sm focus:outline-none focus:border-cyan-500 placeholder-slate-600"
            />
            <p className="text-slate-600 text-xs mt-1">
              Para WhatsApp: <span className="font-mono">https://wa.me/50412345678</span> · Para email: <span className="font-mono">mailto:tu@email.com</span>
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleAddLink}
              disabled={saving || !newLabel.trim() || !newHref.trim()}
              className="px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-sm font-semibold transition-colors disabled:opacity-60"
            >
              {saving ? 'Guardando…' : 'Agregar'}
            </button>
            <button
              onClick={() => { setShowAddForm(false); setNewLabel(''); setNewIcon('fa-solid fa-globe'); setNewHref(''); }}
              className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm transition-colors border border-slate-700"
            >
              Cancelar
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setShowAddForm(true)}
          className="w-full px-4 py-3 rounded-xl border-2 border-dashed border-slate-700 hover:border-cyan-500/50 text-slate-500 hover:text-cyan-400 text-sm font-medium transition-colors flex items-center justify-center gap-2"
        >
          <i className="fa-solid fa-plus" />
          Agregar red social
        </button>
      )}

      {/* Icon suggestions datalist */}
      <datalist id="icon-suggestions">
        {ICON_SUGGESTIONS.map(icon => (
          <option key={icon} value={icon} />
        ))}
      </datalist>

      {/* Help */}
      <div className="mt-8 bg-slate-900 border border-slate-800 rounded-xl p-4">
        <h3 className="text-slate-300 font-semibold text-sm mb-2">
          <i className="fa-solid fa-circle-info text-cyan-400 mr-2" />
          Cómo usar íconos
        </h3>
        <p className="text-slate-500 text-xs leading-relaxed">
          Usa clases de <strong className="text-slate-400">Font Awesome 6</strong>. Ejemplos:
          <span className="block font-mono mt-1 text-slate-400">fa-brands fa-whatsapp · fa-brands fa-linkedin · fa-brands fa-github · fa-solid fa-envelope · fa-brands fa-telegram</span>
          Busca más en <span className="text-cyan-400">fontawesome.com/icons</span>
        </p>
      </div>
    </div>
  );
}
