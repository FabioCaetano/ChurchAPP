'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/auth-store';
import { getServices } from '@/lib/api';

export default function ServicesPage() {
  const router = useRouter();
  const { isAuthenticated, logout } = useAuthStore();
  const [services, setServices] = useState([]);

  useEffect(() => {
    if (!isAuthenticated) { router.push('/login'); return; }
    getServices().then((r) => setServices(r.data)).catch(() => {});
  }, [isAuthenticated]);

  if (!isAuthenticated) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <aside className="fixed inset-y-0 left-0 w-60 bg-white border-r p-4 flex flex-col">
        <a href="/" className="flex items-center gap-2 mb-8">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">E</span>
          </div>
          <span className="font-semibold">EcclesiaOS</span>
        </a>
        <nav className="space-y-1 flex-1">
          {[{ href: '/', label: 'Dashboard' }, { href: '/people', label: 'Pessoas' }, { href: '/groups', label: 'Grupos' }, { href: '/services', label: 'Cultos' }].map((i) => (
            <a key={i.href} href={i.href} className="block px-3 py-2 rounded-lg text-sm text-gray-700 hover:bg-gray-100">{i.label}</a>
          ))}
        </nav>
        <button onClick={() => { logout(); router.push('/login'); }} className="text-sm text-red-600 px-3 py-2 rounded-lg hover:bg-red-50">Sair</button>
      </aside>
      <main className="ml-60 p-8">
        <h1 className="text-2xl font-bold mb-6">Cultos ({services.length})</h1>
        <div className="space-y-4">
          {services.map((s) => (
            <div key={s.id} className="bg-white p-6 rounded-xl shadow-sm border flex justify-between items-center">
              <div>
                <h3 className="font-semibold">{s.service?.name}</h3>
                <p className="text-sm text-gray-500 mt-1">{new Date(s.date).toLocaleDateString('pt-BR')}</p>
              </div>
              <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs">{s.status}</span>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
