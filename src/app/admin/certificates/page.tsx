'use client';

import { useState, useEffect, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import DataTable from '@/components/admin/DataTable';
import ConfirmDialog from '@/components/admin/ConfirmDialog';
import CertificateForm from '@/components/admin/CertificateForm';

interface Certificate {
  id: number;
  title: string;
  institution: string;
  duration: string;
  description: string;
  link: string;
  category?: string;
  display_order: number;
  is_active: boolean;
}

interface Education {
  id: number;
  title: string;
  institution: string;
  duration: string;
  description: string;
  certificate_link: string;
  display_order: number;
  is_active: boolean;
}

function toast(message: string, type: 'success' | 'error') {
  const fn = (window as { __adminToast?: (m: string, t: 'success' | 'error') => void }).__adminToast;
  if (fn) fn(message, type);
}

export default function CertificatesAdminPage() {
  const [activeTab, setActiveTab] = useState<'certificates' | 'education'>('certificates');

  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [education, setEducation] = useState<Education[]>([]);
  const [loading, setLoading] = useState(true);

  const [formOpen, setFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<(Certificate | Education) | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<(Certificate | Education) | null>(null);
  const [deleting, setDeleting] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [certsRes, eduRes] = await Promise.all([
        fetch('/api/admin/certificates'),
        fetch('/api/admin/education'),
      ]);
      setCertificates(await certsRes.json());
      setEducation(await eduRes.json());
    } catch {
      toast('Error cargando datos', 'error');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  const isCert = activeTab === 'certificates';
  const apiBase = isCert ? '/api/admin/certificates' : '/api/admin/education';

  async function handleSave(formData: { title: string; institution: string; duration: string; description: string; link?: string; certificate_link?: string; category?: string; display_order: number; is_active?: boolean }) {
    const url = editingItem ? `${apiBase}/${editingItem.id}` : apiBase;
    const method = editingItem ? 'PUT' : 'POST';

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });

    if (res.ok) {
      toast(editingItem ? 'Actualizado' : 'Creado', 'success');
      setFormOpen(false);
      setEditingItem(null);
      loadData();
    } else {
      toast('Error guardando', 'error');
      throw new Error('Save failed');
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    const res = await fetch(`${apiBase}/${deleteTarget.id}`, { method: 'DELETE' });
    if (res.ok) {
      toast('Eliminado', 'success');
    } else {
      toast('Error eliminando', 'error');
    }
    setDeleting(false);
    setDeleteTarget(null);
    loadData();
  }

  const certColumns = [
    { key: 'title', label: 'Título' },
    { key: 'institution', label: 'Institución' },
    { key: 'category', label: 'Categoría' },
    { key: 'duration', label: 'Duración' },
    {
      key: 'link',
      label: 'PDF',
      render: (c: Certificate) =>
        c.link ? (
          <a href={c.link} target="_blank" rel="noopener noreferrer" className="text-cyan-400 text-xs hover:underline">
            Ver PDF
          </a>
        ) : (
          <span className="text-slate-500 text-xs">—</span>
        ),
    },
  ];

  const eduColumns = [
    { key: 'title', label: 'Título' },
    { key: 'institution', label: 'Institución' },
    { key: 'duration', label: 'Duración' },
    {
      key: 'certificate_link',
      label: 'Certificado',
      render: (e: Education) =>
        e.certificate_link ? (
          <a href={e.certificate_link} target="_blank" rel="noopener noreferrer" className="text-cyan-400 text-xs hover:underline">
            Ver PDF
          </a>
        ) : (
          <span className="text-slate-500 text-xs">—</span>
        ),
    },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-slate-100">Certificados & Educación</h1>
        <button
          onClick={() => { setEditingItem(null); setFormOpen(true); }}
          className="px-4 py-2 text-sm font-medium bg-cyan-500 text-slate-900 rounded-xl hover:bg-cyan-400 transition-colors"
        >
          + Nuevo
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setActiveTab('certificates')}
          className={`px-4 py-2 text-sm font-medium rounded-xl transition-colors ${
            activeTab === 'certificates'
              ? 'bg-cyan-500 text-slate-900'
              : 'bg-slate-800 text-slate-400 hover:text-white border border-slate-700'
          }`}
        >
          Certificados ({certificates.length})
        </button>
        <button
          onClick={() => setActiveTab('education')}
          className={`px-4 py-2 text-sm font-medium rounded-xl transition-colors ${
            activeTab === 'education'
              ? 'bg-cyan-500 text-slate-900'
              : 'bg-slate-800 text-slate-400 hover:text-white border border-slate-700'
          }`}
        >
          Educación ({education.length})
        </button>
      </div>

      {isCert ? (
        <DataTable
          columns={certColumns}
          data={certificates}
          loading={loading}
          onEdit={(c) => { setEditingItem(c); setFormOpen(true); }}
          onDelete={(c) => setDeleteTarget(c)}
        />
      ) : (
        <DataTable
          columns={eduColumns}
          data={education}
          loading={loading}
          onEdit={(e) => { setEditingItem(e); setFormOpen(true); }}
          onDelete={(e) => setDeleteTarget(e)}
        />
      )}

      <AnimatePresence>
        {formOpen && (
          <CertificateForm
            item={editingItem as Parameters<typeof CertificateForm>[0]['item']}
            type={activeTab === 'certificates' ? 'certificate' : 'education'}
            onSave={handleSave as Parameters<typeof CertificateForm>[0]['onSave']}
            onClose={() => { setFormOpen(false); setEditingItem(null); }}
          />
        )}
      </AnimatePresence>

      <ConfirmDialog
        isOpen={!!deleteTarget}
        title="Eliminar elemento"
        message={`¿Eliminar "${deleteTarget?.title}"? Esta acción no se puede deshacer.`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        loading={deleting}
      />
    </div>
  );
}
