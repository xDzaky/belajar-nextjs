import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Project | Pembelajaran 3.7",
  description: "Daftar proyek pengembangan frontend yang telah dikerjakan.",
};

interface ProjectItem {
  id: number;
  title: string;
  category: string;
  description: string;
  techStack: string[];
  status: string;
}

const projects: ProjectItem[] = [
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
];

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

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {projects.map((project) => (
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
    </section>
  );
}
