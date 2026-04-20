'use client';

import { useEffect, useState } from 'react';

interface AdminHeaderProps {
  title: string;
  onMenuClick: () => void;
}

export default function AdminHeader({ title, onMenuClick }: AdminHeaderProps) {
  const [time, setTime] = useState('');

  useEffect(() => {
    function updateTime() {
      setTime(new Date().toLocaleTimeString('es-HN', { hour: '2-digit', minute: '2-digit' }));
    }
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="h-16 bg-slate-900 border-b border-slate-700 flex items-center justify-between px-6 flex-shrink-0">
      <div className="flex items-center gap-4">
        {/* Hamburger for mobile */}
        <button
          onClick={onMenuClick}
          className="lg:hidden text-slate-400 hover:text-white p-1"
          aria-label="Abrir menú"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <h2 className="text-slate-100 font-semibold text-lg">{title}</h2>
      </div>

      <div className="flex items-center gap-3">
        <span className="text-slate-400 text-sm">{time}</span>
        <span className="bg-cyan-500/20 text-cyan-400 text-xs font-semibold px-3 py-1 rounded-full border border-cyan-500/30">
          Admin
        </span>
      </div>
    </header>
  );
}
