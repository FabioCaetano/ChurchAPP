'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/auth-store';
import { getPeople, getGroups, getServices } from '@/lib/api';
import Link from 'next/link';
import { useState } from 'react';

function Sidebar({ logout }) {
  return (
    <aside className="fixed inset-y-0 left-0 w-60 bg-white border-r p-4 flex flex-col">
      <Link href="/" className="flex items-center gap-2 mb-8">
        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
          <span className="text-white font-bold text-sm">E</span>
        </div>
        <span className="font-semibold">EcclesiaOS</span>
      </Link>
      <nav className="space-y-1 flex-1">
        {[
          { href: '/', label: 'Dashboard' },
          { href: '/people', label: 'Pessoas' },
          { href: '/groups', label: 'Grupos' },
          { href: '/services', label: 'Cultos' },
        ].map((item) => (
          <Link key={item.href} href={item.href} className="block px-3 py-2 rounded-lg text-sm text-gray-700 hover:bg-gray-100">
            {item.label}
          </Link>
        ))}
      </nav>
      <button onClick={logout} className="text-sm text-red-600 hover:bg-red-50 px-3 py-2 rounded-lg">Sair</button>
    </aside>
  );
}

export default function DashboardPage() {
  const router = useRouter();
  const { isAuthenticated, user, tenant, logout } = useAuthStore();
  const [stats, setStats] = useState({ people: 0, groups: 0, services: 0 });

  useEffect(() => {
    if (!isAuthenticated) { router.push('/login'); return; }
    Promise.all([getPeople(), getGroups(), getServices()]).then(([p, g, s]) =>
      setStats({ people: p.data.total, groups: g.data.length, services: s.data.length })
    ).catch(() => {});
  }, [isAuthenticated]);

  if (!isAuthenticated) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar logout={() => { logout(); router.push('/login'); }} />
      <main className="ml-60 p-8">
        <h1 className="text-2xl font-bold mb-6">Olá, {user?.firstName}! 👋</h1>
        <div className="grid grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <p className="text-sm text-gray-500">Pessoas</p>
            <p className="text-3xl font-bold">{stats.people}</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <p className="text-sm text-gray-500">Grupos</p>
            <p className="text-3xl font-bold">{stats.groups}</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <p className="text-sm text-gray-500">Cultos</p>
            <p className="text-3xl font-bold">{stats.services}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <h2 className="font-semibold mb-2">Igreja: {tenant?.name}</h2>
          <p className="text-sm text-gray-500">Selecione um módulo no menu lateral para começar.</p>
        </div>
      </main>
    </div>
  );
}
