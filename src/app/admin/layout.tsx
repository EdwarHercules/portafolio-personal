'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import AdminSidebar from '@/components/admin/AdminSidebar';
import AdminHeader from '@/components/admin/AdminHeader';
import { AnimatePresence, motion } from 'framer-motion';

interface Toast {
  id: number;
  message: string;
  type: 'success' | 'error';
}

function ToastRegistrar({ addToast }: { addToast: (msg: string, type: 'success' | 'error') => void }) {
  if (typeof window !== 'undefined') {
    (window as { __adminToast?: (msg: string, type: 'success' | 'error') => void }).__adminToast = addToast;
  }
  return null;
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [checking, setChecking] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    if (pathname === '/admin/login') {
      setChecking(false);
      return;
    }

    fetch('/api/admin/projects')
      .then((res) => {
        if (res.status === 401) {
          router.replace('/admin/login');
        } else {
          setChecking(false);
        }
      })
      .catch(() => {
        router.replace('/admin/login');
      });
  }, [pathname, router]);

  function addToast(message: string, type: 'success' | 'error') {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  }

  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  if (checking) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <span className="w-8 h-8 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const titles: Record<string, string> = {
    '/admin/projects': 'Proyectos',
    '/admin/skills': 'Skills',
    '/admin/certificates': 'Certificados & Educación',
    '/admin/about': 'Sobre Mí',
    '/admin/profile': 'Fotos de Perfil',
    '/admin/social': 'Redes Sociales',
  };
  const currentTitle = (pathname && titles[pathname]) ? titles[pathname] : 'Admin';

  return (
    <div className="min-h-screen bg-slate-900 flex">
      {/* Overlay mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-slate-950/60 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-30 w-60 transform transition-transform duration-300 lg:relative lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <AdminSidebar onClose={() => setSidebarOpen(false)} />
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        <AdminHeader
          title={currentTitle}
          onMenuClick={() => setSidebarOpen(true)}
        />
        <main className="flex-1 p-6 overflow-auto">
          {/* Pass addToast via context-like approach using data attribute trick */}
          <div data-add-toast="true" id="admin-main">
            <ToastRegistrar addToast={addToast} />
            {children}
          </div>
        </main>
      </div>

      {/* Toast notifications */}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 100 }}
              className={`px-4 py-3 rounded-xl text-sm font-medium shadow-lg border ${
                toast.type === 'success'
                  ? 'bg-emerald-900/90 text-emerald-200 border-emerald-700'
                  : 'bg-red-900/90 text-red-200 border-red-700'
              }`}
            >
              {toast.message}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
