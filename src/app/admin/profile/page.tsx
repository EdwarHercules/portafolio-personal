'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';

type PhotoKey = 'hero_photo' | 'about_photo';
type CvKey = 'cv_es' | 'cv_en';

interface PhotoCardProps {
  label: string;
  photoKey: PhotoKey;
  currentUrl: string;
  shape: 'circle' | 'rect';
  onSaved: (key: PhotoKey, url: string) => void;
}

function PhotoCard({ label, photoKey, currentUrl, shape, onSaved }: PhotoCardProps) {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<{ msg: string; ok: boolean } | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const displayUrl = previewUrl ?? currentUrl;

  function showToast(msg: string, ok: boolean) {
    setToast({ msg, ok });
    setTimeout(() => setToast(null), 3000);
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      showToast('Solo se permiten imágenes', false);
      return;
    }
    if (file.size > 20 * 1024 * 1024) {
      showToast('El archivo supera los 20MB', false);
      return;
    }

    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  }

  async function handleSave() {
    if (!selectedFile) return;

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('file', selectedFile);

      const uploadRes = await fetch('/api/admin/upload', {
        method: 'POST',
        body: formData,
      });

      if (!uploadRes.ok) {
        const err = await uploadRes.json();
        showToast(err.error ?? 'Error al subir', false);
        return;
      }

      const { url } = await uploadRes.json() as { url: string };

      const settingsRes = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key: photoKey, value: url }),
      });

      if (!settingsRes.ok) {
        showToast('Error al guardar en BD', false);
        return;
      }

      onSaved(photoKey, url);
      setSelectedFile(null);
      setPreviewUrl(null);
      showToast('Foto actualizada', true);
    } catch {
      showToast('Error inesperado', false);
    } finally {
      setLoading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  }

  return (
    <div className="flex flex-col items-center gap-5 bg-slate-900 rounded-xl p-6 border border-slate-800 flex-1 min-w-[260px]">
      <h2 className="text-slate-200 font-semibold text-base">{label}</h2>

      {/* Preview */}
      <div
        className={`relative bg-slate-800 overflow-hidden ${
          shape === 'circle'
            ? 'w-[200px] h-[200px] rounded-full'
            : 'w-[220px] h-[260px] rounded-2xl'
        }`}
      >
        {displayUrl ? (
          <Image
            src={displayUrl}
            alt={label}
            fill
            className={shape === 'circle' ? 'object-cover' : 'object-cover object-top'}
            unoptimized
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-slate-600 text-sm">
            Sin foto
          </div>
        )}
      </div>

      <p className="text-slate-500 text-xs">jpg, png, webp · máx 20MB</p>

      {/* Hidden file input */}
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
      />

      <button
        onClick={() => inputRef.current?.click()}
        disabled={loading}
        className="w-full px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-medium transition-colors border border-slate-700"
      >
        Subir nueva foto
      </button>

      {selectedFile && (
        <button
          onClick={handleSave}
          disabled={loading}
          className="w-full px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-sm font-semibold transition-colors disabled:opacity-60"
        >
          {loading ? 'Guardando…' : 'Guardar foto'}
        </button>
      )}

      {toast && (
        <div
          className={`w-full text-center text-sm px-3 py-2 rounded-lg font-medium ${
            toast.ok
              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
              : 'bg-red-500/10 text-red-400 border border-red-500/20'
          }`}
        >
          {toast.msg}
        </div>
      )}
    </div>
  );
}

interface CvCardProps {
  label: string;
  cvKey: CvKey;
  currentUrl: string;
  onSaved: (key: CvKey, url: string) => void;
}

function CvCard({ label, cvKey, currentUrl, onSaved }: CvCardProps) {
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<{ msg: string; ok: boolean } | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  function showToast(msg: string, ok: boolean) {
    setToast({ msg, ok });
    setTimeout(() => setToast(null), 3000);
  }

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== 'application/pdf') {
      showToast('Solo se permiten archivos PDF', false);
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);

      const uploadRes = await fetch('/api/admin/upload', {
        method: 'POST',
        body: formData,
      });

      if (!uploadRes.ok) {
        const err = await uploadRes.json();
        showToast(err.error ?? 'Error al subir', false);
        return;
      }

      const { url } = await uploadRes.json() as { url: string };

      const settingsRes = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key: cvKey, value: url }),
      });

      if (!settingsRes.ok) {
        showToast('Error al guardar en BD', false);
        return;
      }

      onSaved(cvKey, url);
      showToast('CV actualizado correctamente', true);
    } catch {
      showToast('Error inesperado', false);
    } finally {
      setLoading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  }

  const filename = currentUrl ? currentUrl.split('/').pop() : null;

  return (
    <div className="flex flex-col gap-4 bg-slate-900 rounded-xl p-6 border border-slate-800 flex-1 min-w-[260px]">
      <h2 className="text-slate-200 font-semibold text-base">{label}</h2>

      {/* Status */}
      <div className="flex items-center gap-2">
        {currentUrl ? (
          <>
            <i className="fa-solid fa-file-pdf text-cyan-400" />
            <span className="text-slate-300 text-sm truncate max-w-[180px]">{filename}</span>
            <span className="text-emerald-400 text-xs font-medium">✅ Subido</span>
          </>
        ) : (
          <span className="text-slate-500 text-sm">❌ Sin CV subido</span>
        )}
      </div>

      {/* Hidden file input */}
      <input
        ref={inputRef}
        type="file"
        accept="application/pdf"
        className="hidden"
        onChange={handleFileChange}
      />

      <button
        onClick={() => inputRef.current?.click()}
        disabled={loading}
        className="w-full px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-medium transition-colors border border-slate-700 disabled:opacity-60"
      >
        {loading ? 'Subiendo…' : 'Subir nuevo PDF'}
      </button>

      {currentUrl && (
        <a
          href={currentUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full px-4 py-2 rounded-lg border border-slate-700 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/50 text-sm font-medium transition-colors text-center"
        >
          Ver PDF actual
        </a>
      )}

      {toast && (
        <div
          className={`w-full text-center text-sm px-3 py-2 rounded-lg font-medium ${
            toast.ok
              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
              : 'bg-red-500/10 text-red-400 border border-red-500/20'
          }`}
        >
          {toast.msg}
        </div>
      )}
    </div>
  );
}

export default function ProfilePage() {
  const [photos, setPhotos] = useState<Record<string, string>>({});
  const [fetched, setFetched] = useState(false);

  useEffect(() => {
    fetch('/api/settings')
      .then(r => r.json())
      .then((data: Record<string, string>) => {
        setPhotos(data);
        setFetched(true);
      })
      .catch(() => setFetched(true));
  }, []);

  function handleSaved(key: PhotoKey | CvKey, url: string) {
    setPhotos(prev => ({ ...prev, [key]: url }));
  }

  if (!fetched) {
    return (
      <div className="flex items-center justify-center h-64 text-slate-500 text-sm">
        Cargando…
      </div>
    );
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-slate-100 mb-2">Fotos de Perfil</h1>
      <p className="text-slate-400 text-sm mb-8">
        Las fotos se actualizan en el portafolio público de forma inmediata.
      </p>

      <div className="flex flex-wrap gap-6">
        <PhotoCard
          label="Foto Hero (circular)"
          photoKey="hero_photo"
          currentUrl={photos['hero_photo'] ?? '/traje.jpg'}
          shape="circle"
          onSaved={handleSaved}
        />
        <PhotoCard
          label="Foto About (rectangular)"
          photoKey="about_photo"
          currentUrl={photos['about_photo'] ?? '/graduacion.jpg'}
          shape="rect"
          onSaved={handleSaved}
        />
      </div>

      <hr className="border-slate-800 my-8" />

      <h1 className="text-2xl font-bold text-slate-100 mb-2">Curriculum Vitae</h1>
      <p className="text-slate-400 text-sm mb-8">
        Los CVs se actualizan en el portafolio público de forma inmediata.
      </p>

      <div className="flex flex-wrap gap-6">
        <CvCard
          label="CV en Español"
          cvKey="cv_es"
          currentUrl={photos['cv_es'] ?? ''}
          onSaved={handleSaved}
        />
        <CvCard
          label="CV en Inglés"
          cvKey="cv_en"
          currentUrl={photos['cv_en'] ?? ''}
          onSaved={handleSaved}
        />
      </div>
    </div>
  );
}
