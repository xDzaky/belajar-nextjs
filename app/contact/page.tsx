import type { Metadata } from "next";

// Metadata khusus halaman Contact (berbeda dari halaman lain).
export const metadata: Metadata = {
  title: "Contact | Belajar Next.js",
  description: "Halaman kontak untuk menghubungi Achmad Dzaki Habibullah Al Azhar.",
};

// Server Component: hanya menampilkan teks, tidak ada interaksi,
// jadi tidak perlu "use client".
export default function ContactPage() {
  return (
    <section className="mx-auto w-full max-w-3xl px-4 py-12 sm:py-16">
      <h1 className="text-3xl font-bold tracking-tight text-foreground">
        Contact
      </h1>
      <p className="mt-2 text-muted-foreground">
        Kamu bisa menghubungi saya melalui informasi berikut.
      </p>

      <ul className="mt-6 space-y-2 rounded-xl border border-border p-6 text-foreground">
        <li>Email: dzaky@example.com</li>
        <li>Phone: 0812-3456-7890</li>
        <li>School: SMK Negeri 1 Probolinggo</li>
      </ul>
    </section>
  );
}
