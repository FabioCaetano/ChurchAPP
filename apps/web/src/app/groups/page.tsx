'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/auth-store';
import { getGroups } from '@/lib/api';

export default function GroupsPage() {
  const router = useRouter();
  const { isAuthenticated, logout } = useAuthStore();
  const [groups, setGroups] = useState([]);

  useEffect(() => {
    if (!isAuthenticated) { router.push('/login'); return; }
    getGroups().then((r) => setGroups(r.data)).catch(() => {});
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
        <h1 className="text-2xl font-bold mb-6">Grupos ({groups.length})</h1>
        <div className="grid grid-cols-3 gap-6">
          {groups.map((g) => (
            <div key={g.id} className="bg-white p-6 rounded-xl shadow-sm border">
              <h3 className="font-semibold">{g.name}</h3>
              <p className="text-sm text-gray-500 mt-1">{g.type} • {g._count?.members || g.members?.length || 0} membros</p>
              {g.meetingDay && <p className="text-sm text-gray-400 mt-1">{g.meetingDay} {g.meetingTime}</p>}
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
