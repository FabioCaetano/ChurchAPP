'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/auth-store';
import { getPeople } from '@/lib/api';

export default function PeoplePage() {
  const router = useRouter();
  const { isAuthenticated, logout } = useAuthStore();
  const [people, setPeople] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (!isAuthenticated) { router.push('/login'); return; }
    getPeople().then((r) => setPeople(r.data.items)).catch(() => {});
  }, [isAuthenticated]);

  if (!isAuthenticated) return null;

  const filtered = people.filter((p) =>
    !search || `${p.firstName} ${p.lastName}`.toLowerCase().includes(search.toLowerCase())
  );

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
        <h1 className="text-2xl font-bold mb-6">Pessoas ({people.length})</h1>
        <input
          className="w-full max-w-md border border-gray-300 rounded-lg px-3 py-2 mb-4 text-sm"
          placeholder="Buscar por nome..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="text-left px-4 py-3 font-medium text-gray-500">Nome</th>
                <th className="text-left px-4 py-3 font-medium text-gray-500">Email</th>
                <th className="text-left px-4 py-3 font-medium text-gray-500">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id} className="border-b hover:bg-gray-50">
                  <td className="px-4 py-3">{p.firstName} {p.lastName}</td>
                  <td className="px-4 py-3 text-gray-500">{p.email || '—'}</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs">{p.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
