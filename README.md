# Inventory Management — gabungan frontend + backend

Satu repo berisi aplikasi inventory & supply chain (MSIB Batch 7 Stechoq):
frontend Vue 3 + backend Express + Prisma (PostgreSQL).

## Struktur

```
inventory-manajement/
├── frontend/            # Vue 3 (Vue CLI), Pinia, axios
├── backend/             # Express, Prisma, JWT, bcrypt
│   ├── src/app.js       # aplikasi Express (dipakai server lokal & Vercel)
│   ├── src/index.js     # entry lokal: listen di PORT
│   └── prisma/          # schema + migrations (PostgreSQL)
├── api/index.js         # entry Vercel serverless -> backend/src/app
└── vercel.json          # install + build + output untuk satu project Vercel
```

## Jalan lokal

```bash
# backend (terminal 1) — isi backend/.env dulu, lihat backend/.env.example
npm --prefix backend install
npm --prefix backend start        # http://localhost:3000

# frontend (terminal 2)
npm --prefix frontend install
npm --prefix frontend run serve   # http://localhost:8080, API via VUE_APP_API_URL
```

## Deploy (Vercel, satu project)

Import repo ini sebagai satu project Vercel. `vercel.json` sudah mengatur:
install kedua package, build frontend, generate Prisma client,
output `frontend/dist`. API hidup di `/api/*` pada domain yang sama.

Env var yang wajib diisi di Vercel (Project Settings → Environment Variables):
- `DATABASE_URL` — PostgreSQL, mis. dari Neon/Supabase (gratis)
- `JWT_SECRET` — secret acak untuk JWT

## Perbaikan dari repo lama (30 Nov 2026)

- `backend/src/index.js` lama mencampur `require` (CommonJS) dengan
  `export default` (ESM) sehingga Node gagal load; logika aplikasi
  dipindah ke `backend/src/app.js` (CommonJS murni), `src/index.js`
  tinggal menjalankan server lokal (`app.listen`, PORT).
- `api/index.js` lama mengimpor `../src/app` yang tidak ada; sekarang
  `api/index.js` di root mengarah ke `backend/src/app`.
- Handler `GET /` lama: parameter tertukar `(res, req)` dan
  `console.log(tes)` (variabel tidak ada) — diperbaiki.
- `frontend/src/plugins/axios.js`: baseURL dulu hardcode
  `http://localhost:3000/api/`; sekarang relatif `/api/` saat production
  (satu domain dengan frontend), dan `VUE_APP_API_URL` saat serve lokal
  (lihat `frontend/.env.development`).
