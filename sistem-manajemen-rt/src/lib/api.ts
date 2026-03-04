
import { db as localDb } from './db';

const isProduction = process.env.NODE_ENV === 'production';
// On Netlify, we usually don't have the Express server running in the same way
// unless we use Netlify Functions. For this demo, we'll fallback to LocalStorage
// if the fetch fails or if we are on a static host.

const useLocal = true; // Force local for Netlify demo unless API is specifically configured

export const api = {
  auth: {
    register: async (data: any) => {
      if (useLocal) return localDb.auth.register(data);
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      return res.json();
    },
    login: async (data: any) => {
      if (useLocal) return localDb.auth.login(data);
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      return res.json();
    },
    updateProfile: async (data: any) => {
      if (useLocal) return localDb.auth.updateProfile(data);
      const res = await fetch('/api/auth/update-profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      return res.json();
    },
    getCurrentUser: () => localDb.auth.getCurrentUser(),
    logout: () => localDb.auth.logout()
  },
  stats: {
    get: async () => {
      if (useLocal) return localDb.stats.get();
      const res = await fetch('/api/stats');
      return res.json();
    }
  },
  warga: {
    getAll: async () => {
      if (useLocal) return localDb.warga.getAll();
      const res = await fetch('/api/warga');
      return res.json();
    },
    create: async (data: any) => {
      if (useLocal) return localDb.warga.create(data);
      const res = await fetch('/api/warga', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      return res.json();
    },
    update: async (id: number, data: any) => {
      if (useLocal) return localDb.warga.update(id, data);
      const res = await fetch(`/api/warga/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      return res.json();
    },
    delete: async (id: number) => {
      if (useLocal) return localDb.warga.delete(id);
      const res = await fetch(`/api/warga/${id}`, { method: 'DELETE' });
      return res.json();
    }
  },
  kk: {
    getAll: async () => {
      if (useLocal) return localDb.kk.getAll();
      const res = await fetch('/api/kk');
      return res.json();
    },
    create: async (data: any) => {
      if (useLocal) return localDb.kk.create(data);
      const res = await fetch('/api/kk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      return res.json();
    },
    update: async (id: number, data: any) => {
      if (useLocal) return localDb.kk.update(id, data);
      const res = await fetch(`/api/kk/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      return res.json();
    },
    delete: async (id: number) => {
      if (useLocal) return localDb.kk.delete(id);
      const res = await fetch(`/api/kk/${id}`, { method: 'DELETE' });
      return res.json();
    }
  },
  kas: {
    getAll: async () => {
      if (useLocal) return localDb.kas.getAll();
      const res = await fetch('/api/kas');
      return res.json();
    },
    create: async (data: any) => {
      if (useLocal) return localDb.kas.create(data);
      const res = await fetch('/api/kas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      return res.json();
    },
    update: async (id: number, data: any) => {
      if (useLocal) return localDb.kas.update(id, data);
      const res = await fetch(`/api/kas/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      return res.json();
    },
    delete: async (id: number) => {
      if (useLocal) return localDb.kas.delete(id);
      const res = await fetch(`/api/kas/${id}`, { method: 'DELETE' });
      return res.json();
    }
  },
  surat: {
    getAll: async () => {
      if (useLocal) return localDb.surat.getAll();
      const res = await fetch('/api/surat');
      return res.json();
    },
    create: async (data: any) => {
      if (useLocal) return localDb.surat.create(data);
      const res = await fetch('/api/surat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      return res.json();
    },
    update: async (id: number, data: any) => {
      if (useLocal) return localDb.surat.update(id, data);
      const res = await fetch(`/api/surat/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      return res.json();
    },
    delete: async (id: number) => {
      if (useLocal) return localDb.surat.delete(id);
      const res = await fetch(`/api/surat/${id}`, { method: 'DELETE' });
      return res.json();
    }
  },
  peristiwa: {
    getAll: async () => {
      if (useLocal) return localDb.peristiwa.getAll();
      const res = await fetch('/api/peristiwa');
      return res.json();
    },
    create: async (data: any) => {
      if (useLocal) return localDb.peristiwa.create(data);
      const res = await fetch('/api/peristiwa', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      return res.json();
    },
    update: async (id: number, data: any) => {
      if (useLocal) return localDb.peristiwa.update(id, data);
      const res = await fetch(`/api/peristiwa/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      return res.json();
    },
    delete: async (id: number) => {
      if (useLocal) return localDb.peristiwa.delete(id);
      const res = await fetch(`/api/peristiwa/${id}`, { method: 'DELETE' });
      return res.json();
    }
  },
  iuran: {
    getAll: async () => {
      if (useLocal) return localDb.iuran.getAll();
      const res = await fetch('/api/iuran');
      return res.json();
    },
    create: async (data: any) => {
      if (useLocal) return localDb.iuran.create(data);
      const res = await fetch('/api/iuran', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      return res.json();
    },
    update: async (id: number, data: any) => {
      if (useLocal) return localDb.iuran.update(id, data);
      const res = await fetch(`/api/iuran/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      return res.json();
    },
    delete: async (id: number) => {
      if (useLocal) return localDb.iuran.delete(id);
      const res = await fetch(`/api/iuran/${id}`, { method: 'DELETE' });
      return res.json();
    }
  },
  pengaturan: {
    get: async () => {
      if (useLocal) return localDb.pengaturan.get();
      const res = await fetch('/api/pengaturan');
      return res.json();
    },
    update: async (data: any) => {
      if (useLocal) return localDb.pengaturan.update(data);
      const res = await fetch('/api/pengaturan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      return res.json();
    }
  }
};
