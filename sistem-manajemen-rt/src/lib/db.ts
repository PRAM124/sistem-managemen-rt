
// Client-side Database Manager using LocalStorage
// This allows the app to work on static hosting like Netlify

const STORAGE_KEYS = {
  USERS: 'rt_users',
  WARGA: 'rt_warga',
  KK: 'rt_kk',
  KAS: 'rt_kas',
  SURAT: 'rt_surat',
  PERISTIWA: 'rt_peristiwa',
  IURAN: 'rt_iuran',
  PENGATURAN: 'rt_pengaturan',
  CURRENT_USER: 'rt_current_user'
};

const get = (key: string, defaultValue: any = []) => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : defaultValue;
};

const save = (key: string, data: any) => {
  localStorage.setItem(key, JSON.stringify(data));
};

// Initialize default settings
if (!localStorage.getItem(STORAGE_KEYS.PENGATURAN)) {
  save(STORAGE_KEYS.PENGATURAN, {
    id: 1,
    nama_desa: 'Desa Sukamaju',
    rt: '001',
    rw: '001',
    kecamatan: 'Kecamatan Ceria',
    kota: 'Kota Bahagia',
    logo_url: ''
  });
}

export const db = {
  auth: {
    register: (userData: any) => {
      const users = get(STORAGE_KEYS.USERS);
      if (users.find((u: any) => u.username === userData.username)) {
        throw new Error('Username already exists');
      }
      const newUser = { ...userData, id: Date.now() };
      users.push(newUser);
      save(STORAGE_KEYS.USERS, users);
      return { success: true };
    },
    login: (credentials: any) => {
      const users = get(STORAGE_KEYS.USERS);
      const user = users.find((u: any) => u.username === credentials.username && u.password === credentials.password);
      if (user) {
        const { password, ...userWithoutPassword } = user;
        save(STORAGE_KEYS.CURRENT_USER, userWithoutPassword);
        return { success: true, user: userWithoutPassword };
      }
      throw new Error('Invalid credentials');
    },
    getCurrentUser: () => get(STORAGE_KEYS.CURRENT_USER, null),
    logout: () => localStorage.removeItem(STORAGE_KEYS.CURRENT_USER),
    updateProfile: (profileData: any) => {
      const users = get(STORAGE_KEYS.USERS);
      const index = users.findIndex((u: any) => u.id === profileData.id);
      if (index !== -1) {
        users[index] = { ...users[index], ...profileData };
        save(STORAGE_KEYS.USERS, users);
        save(STORAGE_KEYS.CURRENT_USER, users[index]);
        return { success: true };
      }
      throw new Error('User not found');
    }
  },
  stats: {
    get: () => {
      const warga = get(STORAGE_KEYS.WARGA);
      const kk = get(STORAGE_KEYS.KK);
      const surat = get(STORAGE_KEYS.SURAT);
      const kas = get(STORAGE_KEYS.KAS);

      const totalWarga = warga.filter((w: any) => w.status_warga === 'aktif').length;
      const totalKK = kk.length;
      const totalSurat = surat.length;
      
      const kasMasuk = kas.filter((k: any) => k.tipe === 'masuk').reduce((acc: number, curr: any) => acc + Number(curr.jumlah), 0);
      const kasKeluar = kas.filter((k: any) => k.tipe === 'keluar').reduce((acc: number, curr: any) => acc + Number(curr.jumlah), 0);
      const saldo = kasMasuk - kasKeluar;

      return { totalWarga, totalKK, totalSurat, wargaAktif: totalWarga, saldo };
    }
  },
  warga: {
    getAll: () => get(STORAGE_KEYS.WARGA),
    create: (data: any) => {
      const items = get(STORAGE_KEYS.WARGA);
      const newItem = { ...data, id: Date.now() };
      items.push(newItem);
      save(STORAGE_KEYS.WARGA, items);
      return { success: true };
    },
    update: (id: number, data: any) => {
      const items = get(STORAGE_KEYS.WARGA);
      const index = items.findIndex((i: any) => i.id === Number(id));
      if (index !== -1) {
        items[index] = { ...items[index], ...data };
        save(STORAGE_KEYS.WARGA, items);
        return { success: true };
      }
      return { success: false };
    },
    delete: (id: number) => {
      const items = get(STORAGE_KEYS.WARGA);
      const filtered = items.filter((i: any) => i.id !== Number(id));
      save(STORAGE_KEYS.WARGA, filtered);
      return { success: true };
    }
  },
  kk: {
    getAll: () => get(STORAGE_KEYS.KK),
    create: (data: any) => {
      const items = get(STORAGE_KEYS.KK);
      const newItem = { ...data, id: Date.now() };
      items.push(newItem);
      save(STORAGE_KEYS.KK, items);
      return { success: true };
    },
    update: (id: number, data: any) => {
      const items = get(STORAGE_KEYS.KK);
      const index = items.findIndex((i: any) => i.id === Number(id));
      if (index !== -1) {
        items[index] = { ...items[index], ...data };
        save(STORAGE_KEYS.KK, items);
        return { success: true };
      }
      return { success: false };
    },
    delete: (id: number) => {
      const items = get(STORAGE_KEYS.KK);
      const filtered = items.filter((i: any) => i.id !== Number(id));
      save(STORAGE_KEYS.KK, filtered);
      return { success: true };
    }
  },
  kas: {
    getAll: () => get(STORAGE_KEYS.KAS).sort((a: any, b: any) => new Date(b.tanggal).getTime() - new Date(a.tanggal).getTime()),
    create: (data: any) => {
      const items = get(STORAGE_KEYS.KAS);
      const newItem = { ...data, id: Date.now() };
      items.push(newItem);
      save(STORAGE_KEYS.KAS, items);
      return { success: true };
    },
    update: (id: number, data: any) => {
      const items = get(STORAGE_KEYS.KAS);
      const index = items.findIndex((i: any) => i.id === Number(id));
      if (index !== -1) {
        items[index] = { ...items[index], ...data };
        save(STORAGE_KEYS.KAS, items);
        return { success: true };
      }
      return { success: false };
    },
    delete: (id: number) => {
      const items = get(STORAGE_KEYS.KAS);
      const filtered = items.filter((i: any) => i.id !== Number(id));
      save(STORAGE_KEYS.KAS, filtered);
      return { success: true };
    }
  },
  surat: {
    getAll: () => {
      const surat = get(STORAGE_KEYS.SURAT);
      const warga = get(STORAGE_KEYS.WARGA);
      return surat.map((s: any) => ({
        ...s,
        nama_warga: warga.find((w: any) => w.id === Number(s.warga_id))?.nama || 'Unknown'
      })).sort((a: any, b: any) => new Date(b.tanggal).getTime() - new Date(a.tanggal).getTime());
    },
    create: (data: any) => {
      const items = get(STORAGE_KEYS.SURAT);
      const newItem = { ...data, id: Date.now() };
      items.push(newItem);
      save(STORAGE_KEYS.SURAT, items);
      return { success: true };
    },
    update: (id: number, data: any) => {
      const items = get(STORAGE_KEYS.SURAT);
      const index = items.findIndex((i: any) => i.id === Number(id));
      if (index !== -1) {
        items[index] = { ...items[index], ...data };
        save(STORAGE_KEYS.SURAT, items);
        return { success: true };
      }
      return { success: false };
    },
    delete: (id: number) => {
      const items = get(STORAGE_KEYS.SURAT);
      const filtered = items.filter((i: any) => i.id !== Number(id));
      save(STORAGE_KEYS.SURAT, filtered);
      return { success: true };
    }
  },
  peristiwa: {
    getAll: () => {
      const peristiwa = get(STORAGE_KEYS.PERISTIWA);
      const warga = get(STORAGE_KEYS.WARGA);
      return peristiwa.map((p: any) => ({
        ...p,
        nama_warga: warga.find((w: any) => w.id === Number(p.warga_id))?.nama || 'Unknown'
      })).sort((a: any, b: any) => new Date(b.tanggal).getTime() - new Date(a.tanggal).getTime());
    },
    create: (data: any) => {
      const items = get(STORAGE_KEYS.PERISTIWA);
      const newItem = { ...data, id: Date.now() };
      items.push(newItem);
      save(STORAGE_KEYS.PERISTIWA, items);
      
      // Update warga status if death
      if (data.jenis_peristiwa === 'kematian') {
        const warga = get(STORAGE_KEYS.WARGA);
        const index = warga.findIndex((w: any) => w.id === Number(data.warga_id));
        if (index !== -1) {
          warga[index].status_warga = 'meninggal';
          save(STORAGE_KEYS.WARGA, warga);
        }
      }
      return { success: true };
    },
    update: (id: number, data: any) => {
      const items = get(STORAGE_KEYS.PERISTIWA);
      const index = items.findIndex((i: any) => i.id === Number(id));
      if (index !== -1) {
        items[index] = { ...items[index], ...data };
        save(STORAGE_KEYS.PERISTIWA, items);
        return { success: true };
      }
      return { success: false };
    },
    delete: (id: number) => {
      const items = get(STORAGE_KEYS.PERISTIWA);
      const filtered = items.filter((i: any) => i.id !== Number(id));
      save(STORAGE_KEYS.PERISTIWA, filtered);
      return { success: true };
    }
  },
  iuran: {
    getAll: () => {
      const iuran = get(STORAGE_KEYS.IURAN);
      const warga = get(STORAGE_KEYS.WARGA);
      return iuran.map((i: any) => ({
        ...i,
        nama_warga: warga.find((w: any) => w.id === Number(i.warga_id))?.nama || 'Unknown'
      })).sort((a: any, b: any) => new Date(b.tanggal_bayar).getTime() - new Date(a.tanggal_bayar).getTime());
    },
    create: (data: any) => {
      const items = get(STORAGE_KEYS.IURAN);
      const newItem = { ...data, id: Date.now() };
      items.push(newItem);
      save(STORAGE_KEYS.IURAN, items);
      
      // Also add to Kas RT
      const kas = get(STORAGE_KEYS.KAS);
      kas.push({
        id: Date.now() + 1,
        tanggal: data.tanggal_bayar,
        keterangan: `Iuran Warga: ${data.bulan} ${data.tahun}`,
        jumlah: data.jumlah,
        tipe: 'masuk'
      });
      save(STORAGE_KEYS.KAS, kas);
      
      return { success: true };
    },
    update: (id: number, data: any) => {
      const items = get(STORAGE_KEYS.IURAN);
      const index = items.findIndex((i: any) => i.id === Number(id));
      if (index !== -1) {
        items[index] = { ...items[index], ...data };
        save(STORAGE_KEYS.IURAN, items);
        return { success: true };
      }
      return { success: false };
    },
    delete: (id: number) => {
      const items = get(STORAGE_KEYS.IURAN);
      const filtered = items.filter((i: any) => i.id !== Number(id));
      save(STORAGE_KEYS.IURAN, filtered);
      return { success: true };
    }
  },
  pengaturan: {
    get: () => get(STORAGE_KEYS.PENGATURAN),
    update: (data: any) => {
      save(STORAGE_KEYS.PENGATURAN, { ...data, id: 1 });
      return { success: true };
    }
  }
};
