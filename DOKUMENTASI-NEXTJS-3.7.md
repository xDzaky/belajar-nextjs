# Dokumentasi Pembelajaran Next.js 3.7

Dokumen ini menjelaskan materi Next.js dari nol untuk pemula.
Semua contoh kode diambil dari project ini (`belajar-nextjs`), jadi kamu bisa membuka file aslinya sambil membaca.

**Teknologi:** Next.js 16.4.6 (App Router), React 19, TypeScript, Tailwind CSS 4.

## Daftar Isi

1. [Peta Project](#peta-project)
2. [Materi 1 - App Router dan Routing](#materi-1---app-router-dan-routing)
3. [Materi 2 - Dynamic Routes](#materi-2---dynamic-routes)
4. [Materi 3 - Server Components](#materi-3---server-components)
5. [Materi 4 - Client Components dan "use client"](#materi-4---client-components-dan-use-client)
6. [Materi 5 - Navigasi menggunakan Link](#materi-5---navigasi-menggunakan-link)
7. [Materi 6 - Metadata API](#materi-6---metadata-api)
8. [Kamus Sintaks untuk Pemula](#kamus-sintaks-untuk-pemula)
9. [Cara Menjalankan dan Menguji](#cara-menjalankan-dan-menguji)

---

## Peta Project

```text
app/
├── layout.tsx              <- kerangka semua halaman (Header + isi halaman)
├── page.tsx                <- halaman Home      -> /
├── about/page.tsx          <- halaman About     -> /about
├── contact/page.tsx        <- halaman Contact   -> /contact
├── project/
│   ├── page.tsx            <- daftar project    -> /project
│   └── [id]/page.tsx       <- detail project    -> /project/1, /project/2, ...
├── components/
│   ├── Header.tsx          <- menu navigasi (memakai Link)
│   └── Counter.tsx         <- Client Component (memakai useState)
└── data/
    └── projects.ts         <- data project sederhana (tanpa database)
```

Aturan emas App Router: **nama folder = alamat URL**, dan **file `page.tsx` = isi halamannya**.

---

## Materi 1 - App Router dan Routing

### 1. Pengertian
Routing adalah cara aplikasi menentukan halaman mana yang tampil untuk sebuah alamat URL.
**App Router** adalah sistem routing Next.js yang membuat halaman berdasarkan **struktur folder** di dalam folder `app/`.

### 2. Fungsi
Mengubah struktur folder menjadi alamat website secara otomatis.

### 3. Alasan menggunakan
- Tidak perlu membuat daftar rute manual seperti di React Router.
- Struktur folder langsung menunjukkan halaman apa saja yang ada.
- Next.js otomatis memuat halaman yang dibutuhkan saja.

### 4. Lokasi file

| URL | File |
|---|---|
| `/` | `app/page.tsx` |
| `/about` | `app/about/page.tsx` |
| `/contact` | `app/contact/page.tsx` |
| `/project` | `app/project/page.tsx` |
| (semua halaman) | `app/layout.tsx` |

### 5. Penjelasan sintaks
Contoh dari `app/contact/page.tsx`:

```tsx
export default function ContactPage() {
  return (
    <section>
      <h1>Contact</h1>
    </section>
  );
}
```

| Bagian | Penjelasan |
|---|---|
| `function ContactPage() { ... }` | Membuat sebuah **function** (kumpulan perintah yang punya nama). Dalam React, function yang mengembalikan tampilan disebut **komponen**. Nama komponen diawali huruf besar. |
| `return ( ... )` | `return` artinya "kembalikan hasil ini". Hasilnya adalah tampilan (JSX) yang akan muncul di layar. |
| `export default` | `export` = bagikan agar bisa dipakai file lain. `default` = ini hal utama dari file. Next.js mencari `export default` di `page.tsx` untuk dijadikan isi halaman. |
| `<section>`, `<h1>` | JSX: tulisan mirip HTML yang berada di dalam JavaScript. |

Tentang `layout.tsx`:

```tsx
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id">
      <body>
        <Header />
        <main>{children}</main>
      </body>
    </html>
  );
}
```

- `children` adalah **isi halaman** yang sedang dibuka. Saat membuka `/about`, `children` berisi halaman About.
- `<Header />` ada di layout, jadi muncul di **semua halaman** tanpa ditulis ulang.
- `{children}` memakai kurung kurawal `{}` karena kita menyisipkan **nilai JavaScript** ke dalam JSX.

### 6. Contoh penggunaan
Ingin menambah halaman baru `/tentang-kami`? Cukup buat file `app/tentang-kami/page.tsx` dengan `export default function`. Tidak ada yang perlu didaftarkan di tempat lain.

### 7. Hasil yang diharapkan
Membuka `/`, `/about`, `/contact`, dan `/project` menampilkan halaman masing-masing, dengan Header di bagian atas.

### 8. Kesimpulan
Di App Router: **folder = URL**, **`page.tsx` = isi halaman**, **`layout.tsx` = kerangka bersama**.

---

## Materi 2 - Dynamic Routes

### 1. Pengertian
Dynamic Route adalah halaman yang alamat URL-nya bisa berubah-ubah, misalnya `/project/1`, `/project/2`, `/project/3`. Bagian yang berubah disebut **parameter**.

### 2. Fungsi
Satu file halaman bisa dipakai untuk menampilkan banyak data yang berbeda.

### 3. Alasan menggunakan
Bayangkan ada 100 project. Tanpa Dynamic Route kita harus membuat 100 folder dan 100 file. Dengan Dynamic Route cukup **satu file**.

### 4. Lokasi file
- `app/project/[id]/page.tsx` (halaman detail)
- `app/data/projects.ts` (sumber data)

Nama folder memakai **kurung siku**: `[id]`. Kurung siku memberi tahu Next.js bahwa bagian ini berubah-ubah, dan nilainya diberi nama `id`.

### 5. Penjelasan sintaks

```tsx
import Link from "next/link";
import { projects } from "../../data/projects";

function cariProject(id: number) {
  for (let i = 0; i < projects.length; i++) {
    if (projects[i].id === id) {
      return projects[i];
    }
  }
  return null;
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const hasilParams = await params;
  const id = hasilParams.id;

  const project = cariProject(Number(id));

  if (project === null) {
    return <p>Project tidak ditemukan</p>;
  }

  return <h1>{project.title}</h1>;
}
```

| Bagian | Penjelasan |
|---|---|
| `import { projects } from "..."` | `import` mengambil sesuatu dari file lain. Tanda `{ }` dipakai karena `projects` adalah export bernama (bukan `default`). `../../` artinya naik dua folder. |
| `function cariProject(id: number)` | Function biasa. `id: number` artinya parameter `id` **harus angka**. Ini sintaks TypeScript. |
| `for (let i = 0; ...)` | Perulangan klasik: mulai dari `i = 0`, ulangi selama `i < projects.length`, tambah `i` setiap putaran. |
| `if (... === id)` | `===` membandingkan dua nilai. Jika sama, jalankan isi `if`. |
| `return projects[i]` | Kembalikan project yang cocok dan **hentikan** perulangan. |
| `return null` | Jika perulangan selesai tanpa menemukan apa pun, kembalikan `null` (artinya "tidak ada"). |
| `async` | Penanda bahwa function ini boleh menunggu sesuatu. Wajib ada kalau di dalamnya memakai `await`. |
| `Promise` | Janji bahwa data akan datang **nanti**. Pada Next.js 16, `params` adalah Promise. |
| `await params` | "Tunggu sampai data `params` siap, baru lanjut ke baris berikutnya." |
| `params: Promise<{ id: string }>` | Tipe TypeScript: `params` adalah Promise yang isinya objek dengan `id` berupa **string** (teks). |
| `Number(id)` | Nilai dari URL selalu **teks** (`"1"`). `Number("1")` mengubahnya jadi angka `1` agar cocok dengan `project.id`. |
| `project === null` | Cek apakah project tidak ditemukan. Jika ya, tampilkan pesan lalu berhenti (`return`). |
| `{project.title}` | Kurung kurawal di JSX menampilkan nilai JavaScript. |

> **Penting (Next.js 16):** `params` bukan objek biasa, tapi Promise. Jika lupa `await`, nilainya tidak terbaca. Itu sebabnya function-nya harus `async`.

**Tambahan: `generateStaticParams` (wajib di project ini)**

Di `next.config.ts` project ini ada pengaturan `cacheComponents: true`. Dengan pengaturan itu, saat `pnpm build` Next.js ingin tahu **id apa saja yang ada** supaya bisa menyiapkan halamannya lebih dulu. Tanpa itu, build gagal dengan pesan seperti ini:

```text
Error: Route "/project/[id]": Next.js encountered uncached or runtime data during prerendering.
`params` ... accessed outside of <Suspense> prevents the route from being prerendered
```

Cara memperbaikinya adalah menambahkan function `generateStaticParams`:

```tsx
export function generateStaticParams() {
  return projects.map((project) => ({ id: String(project.id) }));
}
```

| Bagian | Penjelasan |
|---|---|
| `generateStaticParams` | Nama ini **harus persis sama**. Next.js memanggilnya saat build untuk mendapatkan daftar id. |
| `projects.map(...)` | Mengubah daftar project menjadi daftar id. Dari 4 project, hasilnya 4 id. |
| `{ id: String(project.id) }` | Bentuk datanya harus cocok dengan nama folder `[id]`, jadi kuncinya `id`. |
| `String(project.id)` | Mengubah angka `1` menjadi teks `"1"`, karena nilai di URL selalu teks. |
| Hasil akhirnya | `[{ id: "1" }, { id: "2" }, { id: "3" }, { id: "4" }]` |

Hasilnya, `/project/1` sampai `/project/4` disiapkan saat build. ID lain seperti `/project/99` tetap bisa dibuka saat ada yang mengunjunginya, dan menampilkan pesan "Project tidak ditemukan".

### 6. Contoh penggunaan

| URL | Hasil |
|---|---|
| `/project/1` | Detail "Project 1 test" |
| `/project/3` | Detail "Project CRUD" |
| `/project/99` | Pesan "Project tidak ditemukan" |
| `/project/abc` | Pesan "Project tidak ditemukan" (karena `Number("abc")` bukan angka yang valid) |

### 7. Hasil yang diharapkan
ID yang sesuai menampilkan detail project. ID yang tidak sesuai menampilkan pesan, bukan halaman error.

### 8. Kesimpulan
Folder `[id]` + `await params` = satu halaman untuk banyak data. Ingat: di Next.js 16 `params` adalah **Promise**. Karena project ini memakai `cacheComponents: true`, tambahkan juga `generateStaticParams` agar build berhasil.

---

## Materi 3 - Server Components

### 1. Pengertian
Di App Router, semua komponen secara **default** adalah **Server Component**: komponen yang dijalankan di **server**, lalu hasil HTML-nya dikirim ke browser.

### 2. Fungsi
Menyiapkan tampilan halaman di server sehingga browser menerima halaman yang sudah jadi.

### 3. Alasan menggunakan
- Halaman terbuka lebih cepat.
- Kode JavaScript yang dikirim ke browser lebih sedikit.
- Cocok untuk halaman yang hanya **menampilkan** informasi.

### 4. Lokasi file
Semua halaman di project ini adalah Server Component:

- `app/page.tsx` (Home)
- `app/about/page.tsx`
- `app/contact/page.tsx`
- `app/project/page.tsx`
- `app/project/[id]/page.tsx`

Tidak ada satu pun dari file tersebut yang memakai `"use client"`.

### 5. Penjelasan sintaks
Server Component **tidak punya sintaks khusus**. Cirinya justru karena **tidak ada** `"use client"` di atas file.

Hal yang **boleh** di Server Component: menampilkan data, `async`/`await`, `map()`.
Hal yang **tidak boleh**: `useState`, `useEffect`, `onClick`.

Contoh dari `app/project/page.tsx`:

```tsx
{projects.map((project) => (
  <article key={project.id}>
    <h2>{project.title}</h2>
  </article>
))}
```

| Bagian | Penjelasan |
|---|---|
| `projects.map(...)` | `map()` mengulang sebuah daftar (array). Untuk **setiap** project, ia menghasilkan satu `<article>`. Hasilnya: 4 project menjadi 4 card. |
| `(project) => ( ... )` | Function singkat (arrow function). `project` adalah satu item dari daftar saat itu. |
| `key={project.id}` | React butuh `key` yang unik pada setiap item daftar untuk melacak item mana yang berubah. |

### 6. Contoh penggunaan
Kamu juga bisa memakai `filter()` untuk menyaring daftar:

```tsx
// Hanya ambil project yang statusnya "Selesai"
const selesai = projects.filter((project) => project.status === "Selesai");
```

`map()` mengubah **setiap** item, sedangkan `filter()` hanya **memilih** item yang memenuhi syarat. (Di project ini `filter()` belum dipakai, hanya `map()`.)

### 7. Hasil yang diharapkan
Halaman terbuka tanpa error, dan kode di dalamnya tidak mengandung interaksi browser.

### 8. Kesimpulan
Mulai dari Server Component. Ubah menjadi Client Component **hanya jika** benar-benar butuh interaksi.

---

## Materi 4 - Client Components dan "use client"

### 1. Pengertian
**Client Component** adalah komponen yang dijalankan di **browser**, sehingga bisa merespons klik, mengetik, dan menyimpan state. Untuk membuatnya, tulis `"use client"` di baris paling atas file.

### 2. Fungsi
Memberi kemampuan interaksi pada bagian halaman yang membutuhkannya.

### 3. Alasan menggunakan
`useState` dan `onClick` hanya bisa berjalan di browser. Server tidak tahu kapan tombol diklik. Tanpa `"use client"`, Next.js akan menampilkan error.

### 4. Lokasi file
- `app/components/Counter.tsx` (Client Component)
- `app/page.tsx` (menampilkan Counter, tetapi tetap Server Component)

### 5. Penjelasan sintaks

```tsx
"use client";

import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  function tambah() {
    setCount(count + 1);
  }

  function kurangi() {
    setCount(count - 1);
  }

  function reset() {
    setCount(0);
  }

  return (
    <div>
      <p>{count}</p>
      <button onClick={tambah}>Tambah</button>
      <button onClick={kurangi}>Kurangi</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}
```

| Bagian | Penjelasan |
|---|---|
| `"use client";` | Penanda "komponen ini berjalan di browser". **Harus di baris paling atas**, sebelum `import`. |
| `useState` | Hook React untuk menyimpan data yang boleh berubah. Saat datanya berubah, tampilan ikut diperbarui. |
| `const [count, setCount] = useState(0)` | `0` adalah nilai awal. `count` adalah **nilai sekarang**. `setCount` adalah **function untuk mengubahnya**. Penulisan `[a, b]` disebut destructuring array: mengambil dua nilai dari hasil `useState` sekaligus. |
| `const` | Membuat variabel yang tidak boleh diberi nilai ulang secara langsung. Itu sebabnya mengubah `count` harus lewat `setCount`, tidak boleh `count = 5`. |
| `setCount(count + 1)` | Ubah `count` menjadi nilai sekarang ditambah 1. |
| `onClick={tambah}` | Saat tombol diklik, jalankan function `tambah`. Tulis `tambah` **tanpa tanda kurung**, karena kita hanya menunjuk function-nya, belum menjalankannya. |
| `{count}` | Menampilkan nilai `count` di JSX. |

**Tentang `useEffect`:** `useEffect` dipakai untuk menjalankan kode **setelah** tampilan muncul, misalnya mengambil data atau memasang timer. Counter **tidak membutuhkannya**, jadi tidak dipakai di project ini. Aturan sederhana: jangan pakai `useEffect` kalau belum perlu.

Mengapa Home tidak ikut menjadi Client Component? Karena `"use client"` hanya ditulis di `Counter.tsx`. `app/page.tsx` cukup memanggil `<Counter />`. Hanya Counter yang dikirim sebagai JavaScript ke browser, sedangkan Home tetap ringan.

### 6. Contoh penggunaan
Di `app/page.tsx`:

```tsx
import Counter from "./components/Counter";

export default function Home() {
  return (
    <div>
      <h1>Achmad Dzaki Habibullah Al Azhar</h1>
      <Counter />
    </div>
  );
}
```

### 7. Hasil yang diharapkan
Angka awal `0`. Klik **Tambah** menjadi `1`, `2`, `3`. Klik **Kurangi** angka turun. Klik **Reset** kembali ke `0`.

### 8. Kesimpulan
Butuh `useState` atau `onClick`? Pisahkan jadi komponen sendiri, beri `"use client"`, lalu panggil dari halaman Server Component.

---

## Materi 5 - Navigasi menggunakan Link

### 1. Pengertian
`Link` adalah komponen bawaan Next.js untuk berpindah antar halaman di dalam website.

### 2. Fungsi
Berpindah halaman **tanpa memuat ulang seluruh website**, sehingga terasa lebih cepat.

### 3. Alasan menggunakan
Tag `<a>` biasa memuat ulang seluruh halaman. `Link` hanya mengganti bagian yang berbeda, dan Next.js bisa menyiapkan halaman tujuan lebih awal (prefetch).

### 4. Lokasi file
- `app/components/Header.tsx` (menu navigasi)
- `app/project/page.tsx` (tombol "Lihat Detail")
- `app/project/[id]/page.tsx` (tombol kembali)

### 5. Penjelasan sintaks

Menu di `Header.tsx`:

```tsx
import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/project", label: "Project" },
];

{links.map(({ href, label }) => (
  <li key={href}>
    <Link href={href}>{label}</Link>
  </li>
))}
```

Tombol "Lihat Detail" di `app/project/page.tsx`:

```tsx
<Link href={`/project/${project.id}`}>Lihat Detail</Link>
```

| Bagian | Penjelasan |
|---|---|
| `import Link from "next/link"` | Mengambil komponen `Link` dari Next.js. |
| `href="/about"` | Alamat tujuan. Berisi alamat URL, sama seperti `<a href>`. |
| `` `/project/${project.id}` `` | Tanda **backtick** (`` ` ``) membuat *template string*. `${...}` menyisipkan nilai ke dalam teks. Jika `project.id` bernilai `2`, hasilnya `/project/2`. |
| `{ href, label }` | Mengambil `href` dan `label` dari sebuah objek langsung di parameter. Ini bentuk singkat dari `item.href` dan `item.label`. |

### 6. Contoh penggunaan

| Tombol | Menuju |
|---|---|
| Lihat Detail pada Project 1 | `/project/1` |
| Lihat Detail pada Project 2 | `/project/2` |
| Menu Home | `/` |

Gunakan `Link` untuk semua navigasi **di dalam** website. Tag `<a>` hanya untuk link ke website lain.

### 7. Hasil yang diharapkan
Klik menu atau tombol langsung berpindah halaman tanpa layar berkedip putih.

### 8. Kesimpulan
Navigasi internal = `Link`. Untuk alamat yang berubah, gunakan template string dengan backtick.

---

## Materi 6 - Metadata API

### 1. Pengertian
Metadata adalah informasi tentang halaman: **judul** (yang tampil di tab browser) dan **deskripsi** (dibaca mesin pencari seperti Google).

### 2. Fungsi
Mengatur judul tab dan deskripsi setiap halaman.

### 3. Alasan menggunakan
- Tab browser jelas, tidak semua bertuliskan sama.
- Membantu SEO (website lebih mudah dipahami mesin pencari).
- Cukup menulis satu variabel, tidak perlu mengedit tag `<head>` manual.

### 4. Lokasi file

| File | Judul tab |
|---|---|
| `app/layout.tsx` | Belajar Next.js |
| `app/about/page.tsx` | About \| Belajar Next.js |
| `app/contact/page.tsx` | Contact \| Belajar Next.js |
| `app/project/page.tsx` | Project \| Belajar Next.js |

`layout.tsx` menjadi metadata **bawaan** (default). Halaman yang punya metadata sendiri akan menimpanya. Halaman Home dan Detail Project tidak punya metadata sendiri, jadi memakai milik layout.

### 5. Penjelasan sintaks

```tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About | Belajar Next.js",
  description: "Halaman tentang profil Achmad Dzaki Habibullah Al Azhar.",
};
```

| Bagian | Penjelasan |
|---|---|
| `import type { Metadata }` | Mengambil **tipe** `Metadata` dari Next.js. Kata `type` berarti ini hanya untuk TypeScript (membantu mengecek kesalahan penulisan) dan tidak ikut ke hasil akhir. |
| `export const metadata` | Nama variabel **harus persis `metadata`** dan harus di-`export`, supaya Next.js dapat menemukannya. |
| `: Metadata` | Memberi tahu TypeScript bentuk datanya. Jika salah menulis `titel`, editor akan memperingatkan. |
| `title`, `description` | Judul tab dan deskripsi halaman. |

**Aturan penting:** `metadata` **hanya boleh di Server Component**. Jika file memakai `"use client"`, mengekspor `metadata` akan menyebabkan error. Karena itu, Counter (Client Component) tidak punya metadata, dan semua halaman yang punya metadata tidak memakai `"use client"`.

### 6. Contoh penggunaan
Judul berbeda pada setiap halaman. Tinggal buka masing-masing halaman dan lihat teks pada tab browser.

### 7. Hasil yang diharapkan
Tab browser menampilkan judul yang sesuai dengan halaman yang dibuka.

### 8. Kesimpulan
Satu variabel `metadata` per halaman Server Component sudah cukup untuk mengatur judul dan deskripsi.

---

## Kamus Sintaks untuk Pemula

| Sintaks | Artinya |
|---|---|
| `import` | Mengambil kode dari file atau library lain. |
| `export default` | Membagikan satu hal utama dari file agar bisa dipakai file lain. |
| `function` | Kumpulan perintah yang diberi nama. Dalam React, function yang mengembalikan JSX = komponen. |
| `return` | Mengembalikan hasil function dan menghentikan function. |
| `const` | Variabel yang tidak boleh diisi ulang. |
| `let` | Variabel yang boleh diisi ulang (dipakai pada `for`). |
| `async` / `await` | `async` menandai function yang boleh menunggu. `await` menunggu sampai data siap. |
| `Promise` | Data yang "dijanjikan" akan datang nanti. |
| `params` | Nilai dari bagian URL yang dinamis. Di Next.js 16 berupa Promise. |
| `generateStaticParams` | Function yang memberi tahu Next.js daftar id saat build. Wajib untuk Dynamic Route di project ini. |
| `useState` | Menyimpan data yang bisa berubah dan memperbarui tampilan. |
| `useEffect` | Menjalankan kode setelah tampilan muncul. Tidak dipakai di project ini. |
| `"use client"` | Menandai file sebagai Client Component. Harus di baris pertama. |
| `Link` | Komponen navigasi internal Next.js. |
| `Metadata` | Tipe untuk judul dan deskripsi halaman. |
| `{ }` pada JSX | Menyisipkan nilai atau perintah JavaScript ke dalam tampilan. Contoh: `{count}`. |
| `map()` | Mengulang daftar dan membuat satu tampilan untuk setiap item. |
| `filter()` | Memilih item dari daftar yang memenuhi syarat. |
| `string` | Tipe data teks, misalnya `"halo"`. |
| `number` | Tipe data angka, misalnya `42`. |
| `string[]` | Daftar yang isinya teks, misalnya `["React", "Next"]`. |
| `interface` | Cetakan bentuk sebuah objek (field apa saja yang harus ada). |
| `===` | Membandingkan apakah dua nilai sama persis. |
| `null` | Nilai yang berarti "kosong / tidak ada". |

---

## Cara Menjalankan dan Menguji

```bash
pnpm dev      # jalankan mode pengembangan di http://localhost:3000
pnpm lint     # cek kualitas kode
pnpm build    # build untuk produksi
```

Daftar yang bisa dicek manual di browser:

| Cek | URL | Yang diharapkan |
|---|---|---|
| Home + Counter | `/` | Angka 0, tombol Tambah / Kurangi / Reset bekerja |
| About | `/about` | Tab: "About \| Belajar Next.js" |
| Contact | `/contact` | Tab: "Contact \| Belajar Next.js" |
| Project | `/project` | 4 card dengan tombol Lihat Detail |
| Detail ada | `/project/1` | Detail Project 1 |
| Detail tidak ada | `/project/99` | Pesan "Project tidak ditemukan" |

---

## Catatan

- `app/components/TodoList.tsx` dan `app/components/ContactForm.tsx` adalah file latihan yang belum selesai dan tidak termasuk materi 3.7. File tersebut tidak diubah.
- Data project berasal dari `app/data/projects.ts`. Materi ini belum memakai database atau API.
