'use client';

import { useState, useEffect, useCallback } from 'react';
import AboutEditor from '@/components/admin/AboutEditor';

interface Paragraph {
  id: number;
  paragraph_index: number;
  content: string;
  is_active: boolean;
}

function toast(message: string, type: 'success' | 'error') {
  const fn = (window as { __adminToast?: (m: string, t: 'success' | 'error') => void }).__adminToast;
  if (fn) fn(message, type);
}

export default function AboutAdminPage() {
  const [paragraphs, setParagraphs] = useState<Paragraph[]>([]);
  const [loading, setLoading] = useState(true);

  const loadParagraphs = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/about');
      const data = await res.json();
      setParagraphs(data);
    } catch {
      toast('Error cargando contenido', 'error');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadParagraphs(); }, [loadParagraphs]);

  async function handleUpdate(id: number, content: string) {
    const res = await fetch('/api/admin/about', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, content }),
    });

    if (res.ok) {
      toast('Párrafo actualizado', 'success');
      setParagraphs((prev) =>
        prev.map((p) => (p.id === id ? { ...p, content } : p))
      );
    } else {
      toast('Error actualizando párrafo', 'error');
      throw new Error('Update failed');
    }
  }

  async function handleDelete(id: number) {
    const res = await fetch(`/api/admin/about/${id}`, { method: 'DELETE' });
    if (res.ok) {
      toast('Párrafo eliminado', 'success');
      setParagraphs((prev) => prev.filter((p) => p.id !== id));
    } else {
      toast('Error eliminando párrafo', 'error');
    }
  }

  async function handleAdd(content: string) {
    const nextIndex = paragraphs.length > 0
      ? Math.max(...paragraphs.map((p) => p.paragraph_index)) + 1
      : 0;

    const res = await fetch('/api/admin/about', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ paragraph_index: nextIndex, content }),
    });

    if (res.ok) {
      toast('Párrafo agregado', 'success');
      loadParagraphs();
    } else {
      toast('Error agregando párrafo', 'error');
      throw new Error('Add failed');
    }
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-100">Sobre Mí</h1>
        <p className="text-slate-400 text-sm mt-1">Edita los párrafos de la sección &quot;About&quot;</p>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-40 bg-slate-800 rounded-xl animate-pulse border border-slate-700" />
          ))}
        </div>
      ) : (
        <AboutEditor
          paragraphs={paragraphs}
          onUpdate={handleUpdate}
          onDelete={handleDelete}
          onAdd={handleAdd}
        />
      )}
    </div>
  );
}
