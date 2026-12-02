import type { Metadata } from "next";
import ProjectList from "../components/ProjectList";

// Metadata: judul tab browser dan deskripsi halaman ini.
// Hanya boleh dipakai di Server Component (halaman ini tidak memakai "use client").
export const metadata: Metadata = {
  title: "Project | Belajar Next.js",
  description: "Daftar proyek pengembangan frontend yang telah dikerjakan.",
};

// Halaman ini tetap Server Component.
// Bagian yang butuh interaksi (pagination) dipisah ke komponen ProjectList.
export default function ProjectPage() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:py-16">
      <div className="mb-10 max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Project
        </h1>
        <p className="mt-2 text-base text-muted-foreground">
          Kumpulan proyek praktik selama pembelajaran Frontend Development.
        </p>
      </div>

      <ProjectList />
    </section>
  );
}
