import type { Metadata } from "next";

// Metadata khusus halaman About.
export const metadata: Metadata = {
    title: "About | Belajar Next.js",
    description: "Halaman tentang profil Achmad Dzaki Habibullah Al Azhar.",
};

export default function about () {
    return (
        <div className="pb-16 text-black p-20">
            
            <h1 className="mb-8 text-2xl font-bold">Tentang Saya</h1>
            
            <div className="max-w-3xl">
                {/* Bio */}
                <div className="mb-8 ">
                    <h2 className="mb-4 text-xl font-semibold">Bio</h2>
                    <p className="text-gray-600">
                        Halo! Saya Achmad Dzaki Habibullah Al Azhar, siswa SMK Negeri 1 Probolinggo 
                        yang sedang menjalani program magang frontend di Hummatech. Saya passionate 
                        dalam web development dan sedang belajar React JS.
                    </p>
                </div>

                {/* Skills */}
                <div className="mb-8">
                    <h2 className="mb-4 text-xl font-semibold">Skills</h2>
                    <div className="flex flex-wrap gap-3">
                        <button className="rounded-full bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700">
                            HTML
                        </button>
                        <button className="rounded-full bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700">
                            CSS
                        </button>
                        <button className="rounded-full bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700">
                            JavaScript
                        </button>
                        <button className="rounded-full bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700">
                            React JS
                        </button>
                        <button className="rounded-full bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700">
                            Next JS
                        </button>
                    </div>
                </div>

                {/* Contact */}
                <div>
                    <h2 className="mb-4 text-xl font-semibold">Contact</h2>
                    <p className="space-y-1 leading-relaxed text-gray-600">
                        Email: dzaky@example.com<br />
                        Phone: 0812-3456-7890<br />
                        School: SMK Negeri 1 Probolinggo
                    </p>
                </div>
            </div>
        </div>
    );
}
