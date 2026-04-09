import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  user: null,
  tenant: null,
  role: null,
  token: null,
  isAuthenticated: false,
  setAuth: (user, tenant, role, token) => {
    localStorage.setItem('token', token);
    set({ user, tenant, role, token, isAuthenticated: true });
  },
  logout: () => {
    localStorage.removeItem('token');
    set({ user: null, tenant: null, role: null, token: null, isAuthenticated: false });
  },
}));
