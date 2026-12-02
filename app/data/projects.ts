// Data project sederhana (belum memakai database atau API).
// File ini dipakai oleh dua halaman:
// 1. app/project/page.tsx        -> menampilkan semua project
// 2. app/project/[id]/page.tsx   -> menampilkan satu project berdasarkan id

// "interface" = cetakan bentuk data. Setiap project harus punya semua field ini.
// string = teks, number = angka, string[] = daftar teks
export interface ProjectItem {
  id: number;
  title: string;
  category: string;
  description: string;
  techStack: string[];
  status: string;
}

export const projects: ProjectItem[] = [
  {
    id: 1,
    title: "Project 1 test",
    category: "Test",
    description:
      "Aplikasi pencatat tugas harian dengan fitur tambah, tandai selesai, hapus, dan penyimpanan otomatis menggunakan LocalStorage.",
    techStack: ["React", "React Bootstrap", "LocalStorage"],
    status: "Selesai",
  },
  {
    id: 2,
    title: "Portfolio Pribadi",
    category: "React Router",
    description:
      "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Animi odio ducimus voluptatum, rerum natus nisi enim tempore labore repellat qui vel temporibus exercitationem, sequi provident inventore tenetur autem! Non, recusandae.",
    techStack: ["React", "React Router", "Context API"],
    status: "Selesai",
  },
  {
    id: 3,
    title: "Project CRUD",
    category: "REST API & Data",
    description:
      "Pengelolaan data pengguna terintegrasi REST API menggunakan Axios service layer, validasi Zod, search, filter, sort, dan pagination.",
    techStack: ["React", "Axios", "Hook Form", "Zod"],
    status: "Selesai",
  },
  {
    id: 4,
    title: "Project test 4",
    category: "Web Fundamental",
    description:
      "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Animi odio ducimus voluptatum, rerum natus nisi enim tempore labore repellat qui vel temporibus exercitationem, sequi provident inventore tenetur autem! Non, recusandae.",
    techStack: ["HTML", "CSS", "JavaScript"],
    status: "Selesai",
  },
  {
    id: 5,
    title: "Belajar Next.js",
    category: "Next.js",
    description:
      "Latihan dasar Next.js: App Router, dynamic route, Server Component, Client Component, Link, dan Metadata API.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
    status: "Berjalan",
  },
];
