'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface CertFormData {
  title: string;
  institution: string;
  duration: string;
  description: string;
  link?: string;
  certificate_link?: string;
  category?: string;
  display_order: number;
  is_active?: boolean;
}

interface CertificateFormProps {
  item: (CertFormData & { id?: number }) | null;
  type: 'certificate' | 'education';
  onSave: (data: CertFormData) => Promise<void>;
  onClose: () => void;
}

export default function CertificateForm({ item, type, onSave, onClose }: CertificateFormProps) {
  const [form, setForm] = useState<CertFormData>({
    title: '',
    institution: '',
    duration: '',
    description: '',
    link: '',
    certificate_link: '',
    category: 'Otro',
    display_order: 0,
    is_active: true,
  });
  const [saving, setSaving] = useState(false);
  const [uploadingPdf, setUploadingPdf] = useState(false);
  const [uploadPdfError, setUploadPdfError] = useState('');

  useEffect(() => {
    if (item) {
      setForm({
        title: item.title,
        institution: item.institution,
        duration: item.duration,
        description: item.description,
        link: item.link ?? '',
        certificate_link: item.certificate_link ?? '',
        category: (item as CertFormData).category ?? 'Otro',
        display_order: item.display_order,
        is_active: item.is_active ?? true,
      });
    }
  }, [item]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  async function handlePdfUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingPdf(true);
    setUploadPdfError('');

    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await fetch('/api/admin/upload', { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? 'Upload failed');

      setForm((f) => ({ ...f, [linkField]: data.url }));
    } catch (err) {
      setUploadPdfError(err instanceof Error ? err.message : 'Error al subir PDF');
    } finally {
      setUploadingPdf(false);
      e.target.value = '';
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      await onSave(form);
    } finally {
      setSaving(false);
    }
  }

  const isEducation = type === 'education';
  const label = isEducation ? 'Educación' : 'Certificado';
  const linkLabel = isEducation ? 'Link al certificado/título' : 'Link al PDF';
  const linkField = isEducation ? 'certificate_link' : 'link';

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
            {item ? `Editar ${label}` : `Nuevo ${label}`}
          </h3>
          <button onClick={onClose} className="text-slate-400 hover:text-white text-2xl leading-none">×</button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-4">
          <div>
            <label className="block text-slate-300 text-sm font-medium mb-1">Título *</label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
              required
              className="w-full bg-slate-900 border border-slate-700 text-white rounded-xl px-4 py-2.5 focus:outline-none focus:border-cyan-500 text-sm"
            />
          </div>

          <div>
            <label className="block text-slate-300 text-sm font-medium mb-1">Institución *</label>
            <input
              type="text"
              value={form.institution}
              onChange={(e) => setForm((f) => ({ ...f, institution: e.target.value }))}
              required
              className="w-full bg-slate-900 border border-slate-700 text-white rounded-xl px-4 py-2.5 focus:outline-none focus:border-cyan-500 text-sm"
            />
          </div>

          <div>
            <label className="block text-slate-300 text-sm font-medium mb-1">Duración *</label>
            <input
              type="text"
              value={form.duration}
              onChange={(e) => setForm((f) => ({ ...f, duration: e.target.value }))}
              required
              placeholder="Ej: Enero 2023 - Diciembre 2024"
              className="w-full bg-slate-900 border border-slate-700 text-white rounded-xl px-4 py-2.5 focus:outline-none focus:border-cyan-500 text-sm"
            />
          </div>

          <div>
            <label className="block text-slate-300 text-sm font-medium mb-1">Descripción *</label>
            <textarea
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              required
              rows={4}
              className="w-full bg-slate-900 border border-slate-700 text-white rounded-xl px-4 py-2.5 focus:outline-none focus:border-cyan-500 text-sm resize-none"
            />
          </div>

          {!isEducation && (
            <div>
              <label className="block text-slate-300 text-sm font-medium mb-1">Categoría</label>
              <select
                value={form.category ?? 'Otro'}
                onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                className="w-full bg-slate-900 border border-slate-700 text-white rounded-xl px-4 py-2.5 focus:outline-none focus:border-cyan-500 text-sm"
              >
                {['Programación', 'Java', 'Desarrollo Personal', 'Negocio', 'Idiomas', 'Otro'].map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label className="block text-slate-300 text-sm font-medium mb-1">
              {linkLabel} <span className="text-slate-500">(opcional)</span>
            </label>

            <div className="flex gap-2">
              <input
                type="text"
                value={isEducation ? (form.certificate_link ?? '') : (form.link ?? '')}
                onChange={(e) => setForm((f) => ({ ...f, [linkField]: e.target.value }))}
                placeholder="/pdf/certificado.pdf"
                className="flex-1 bg-slate-900 border border-slate-700 text-white rounded-xl px-4 py-2.5 focus:outline-none focus:border-cyan-500 text-sm"
              />

              <label className={`flex items-center gap-1.5 px-3 py-2 rounded-xl border cursor-pointer transition-colors text-xs font-medium flex-shrink-0 ${
                uploadingPdf
                  ? 'border-cyan-500/50 text-cyan-400 bg-cyan-500/10'
                  : 'border-slate-600 text-slate-400 hover:border-cyan-500/50 hover:text-cyan-400'
              }`}>
                {uploadingPdf ? (
                  <span className="w-3 h-3 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" />
                ) : (
                  <i className="fa-solid fa-cloud-arrow-up text-xs" />
                )}
                {uploadingPdf ? 'Subiendo...' : 'Subir PDF'}
                <input
                  type="file"
                  accept="application/pdf"
                  className="hidden"
                  disabled={uploadingPdf}
                  onChange={handlePdfUpload}
                />
              </label>
            </div>

            {uploadPdfError && (
              <p className="text-red-400 text-xs mt-1">{uploadPdfError}</p>
            )}

            {(isEducation ? form.certificate_link : form.link) && (
              <a
                href={isEducation ? form.certificate_link : form.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-cyan-400 text-xs mt-1 hover:underline"
              >
                <i className="fa-solid fa-file-pdf text-xs" />
                Ver PDF actual
              </a>
            )}
          </div>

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
