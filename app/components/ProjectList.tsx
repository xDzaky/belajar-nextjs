"use client";
// Komponen ini Client Component karena memakai useState (halaman aktif berubah saat tombol diklik).
// Metadata tetap ada di app/project/page.tsx yang merupakan Server Component.

import { useState } from "react";
import Link from "next/link";
import { projects } from "../data/projects";

export default function ProjectList() {
  // page = nomor halaman yang sedang dibuka (mulai dari 1)
  const [page, setPage] = useState(1);

  // limit = jumlah card per halaman. Ubah angka ini untuk mengatur jumlahnya.
  const limit = 4;

  // Math.ceil membulatkan ke atas. Contoh: 5 project / 4 = 1.25 -> 2 halaman
  const totalPages = Math.ceil(projects.length / limit);

  // Rumus memotong data:
  // Halaman 1 -> mulai dari index 0, halaman 2 -> mulai dari index 4, dst.
  const startIndex = (page - 1) * limit;
  const projectsOnPage = projects.slice(startIndex, startIndex + limit);

  // Nomor terakhir yang tampil di halaman ini (untuk tulisan "Menampilkan ...")
  const endNumber = Math.min(startIndex + limit, projects.length);

  // Membuat daftar nomor halaman: [1, 2, 3, ...]
  // number[] artinya daftar yang isinya angka
  const pageNumbers: number[] = [];
  for (let i = 1; i <= totalPages; i++) {
    pageNumbers.push(i);
  }

  function halamanSebelumnya() {
    setPage(page - 1);
  }

  function halamanBerikutnya() {
    setPage(page + 1);
  }

  return (
    <div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* map() = mengulang satu card untuk setiap project di halaman ini */}
        {projectsOnPage.map((project) => (
          <article
            key={project.id}
            className="flex flex-col justify-between rounded-xl border border-border bg-card p-6 text-card-foreground shadow-xs transition-colors hover:border-foreground/25"
          >
            <div>
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-muted-foreground">
                  {project.category}
                </span>
                <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground">
                  {project.status}
                </span>
              </div>

              <h2 className="text-xl font-semibold tracking-tight text-foreground">
                {project.title}
              </h2>

              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {project.description}
              </p>

              {/* Link ke Dynamic Route. Contoh: project id 1 -> /project/1 */}
              <Link
                href={`/project/${project.id}`}
                className="mt-4 inline-block rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                Lihat Detail
              </Link>
            </div>

            <ul className="mt-6 flex flex-wrap gap-2 border-t border-border pt-4">
              {project.techStack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-md bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      {/* Pagination hanya tampil kalau halamannya lebih dari 1 */}
      {totalPages > 1 && (
        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            Menampilkan {startIndex + 1} - {endNumber} dari {projects.length} project
          </p>

          <div className="flex items-center gap-2">
            {/* disabled = tombol tidak bisa diklik saat sudah di halaman pertama */}
            <button
              onClick={halamanSebelumnya}
              disabled={page === 1}
              className="rounded-md border border-border px-3 py-2 text-sm text-foreground hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40"
            >
              Sebelumnya
            </button>

            {pageNumbers.map((nomor) => (
              <button
                key={nomor}
                onClick={() => setPage(nomor)}
                className={
                  nomor === page
                    ? "rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground"
                    : "rounded-md border border-border px-3 py-2 text-sm text-foreground hover:bg-muted"
                }
              >
                {nomor}
              </button>
            ))}

            <button
              onClick={halamanBerikutnya}
              disabled={page === totalPages}
              className="rounded-md border border-border px-3 py-2 text-sm text-foreground hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40"
            >
              Berikutnya
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
