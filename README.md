# Library API

RESTful API untuk manajemen perpustakaan.

## Endpoint

| Method | Endpoint | Fungsi |
|--------|----------|--------|
| GET | /api/books | Lihat buku |
| POST | /api/books | Tambah buku |
| PUT | /api/books/:id | Update buku |
| DELETE | /api/books/:id | Hapus buku |
| GET | /api/members | Lihat anggota |
| POST | /api/members | Tambah anggota |
| GET | /api/loans | Lihat peminjaman |
| POST | /api/loans | Pinjam buku |
| PUT | /api/loans/:id/return | Kembalikan buku |

## Cara Run

```bash
npm install
npm start
```

Server: http://localhost:3000
