import Link from "next/link";
import { projects } from "../../data/projects";

// Fungsi sederhana untuk mencari project berdasarkan id.
// Kalau ketemu -> mengembalikan project. Kalau tidak ketemu -> mengembalikan null.
function cariProject(id: number) {
  for (let i = 0; i < projects.length; i++) {
    if (projects[i].id === id) {
      return projects[i];
    }
  }
  return null;
}

// generateStaticParams memberi tahu Next.js id mana saja yang tersedia
// SAAT BUILD, supaya halaman /project/1 sampai /project/4 sudah siap dibuat.
// Wajib ada karena next.config.ts memakai cacheComponents: true.
// Nilai id harus berupa teks (string), sehingga angka diubah dengan String().
export function generateStaticParams() {
  return projects.map((project) => ({ id: String(project.id) }));
}

// Folder [id] membuat halaman dinamis: /project/1, /project/2, dst.
// Ini juga Server Component, jadi boleh memakai "async" dan "await".
//
// Di Next.js 16, params adalah Promise (data yang datang "nanti"),
// jadi kita harus menunggunya dengan await.
export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const hasilParams = await params; // contoh isinya: { id: "1" }
  const id = hasilParams.id; // nilai dari URL selalu berupa teks (string)

  // Number() mengubah teks "1" menjadi angka 1 supaya cocok dengan project.id
  const project = cariProject(Number(id));

  // Kalau id tidak cocok dengan data, tampilkan pesan.
  if (project === null) {
    return (
      <section className="mx-auto w-full max-w-3xl px-4 py-12 sm:py-16">
        <h1 className="text-2xl font-bold text-foreground">
          Project tidak ditemukan
        </h1>
        <p className="mt-2 text-muted-foreground">
          Tidak ada project dengan ID &quot;{id}&quot;.
        </p>
        <Link
          href="/project"
          className="mt-6 inline-block text-sm font-medium text-foreground underline"
        >
          Kembali ke daftar project
        </Link>
      </section>
    );
  }

  // Kalau project ditemukan, tampilkan detailnya.
  return (
    <section className="mx-auto w-full max-w-3xl px-4 py-12 sm:py-16">
      <Link
        href="/project"
        className="text-sm text-muted-foreground hover:text-foreground"
      >
        &larr; Kembali ke daftar project
      </Link>

      <div className="mt-6 rounded-xl border border-border bg-card p-6 text-card-foreground shadow-xs">
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-muted-foreground">
            ID Project: {id}
          </span>
          <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground">
            {project.status}
          </span>
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          {project.title}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">{project.category}</p>

        <p className="mt-4 leading-relaxed text-muted-foreground">
          {project.description}
        </p>

        <h2 className="mt-6 text-sm font-semibold text-foreground">
          Teknologi yang dipakai
        </h2>
        <ul className="mt-2 flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <li
              key={tech}
              className="rounded-md bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
