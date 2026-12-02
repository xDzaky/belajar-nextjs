import Counter from "./components/Counter";

// Halaman Home tetap Server Component (tanpa "use client").
// Hanya Counter yang menjadi Client Component, dan kita tinggal memanggilnya di sini.
export default function Home() {
  return (
    <div className="relative min-h-[calc(100vh-4rem)] w-full overflow-hidden bg-white font-sans">
      <div className="absolute inset-0">
      </div>

      <div className="relative z-10 flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center px-4 text-center">
        <h1 className="text-5xl font-bold text-black">
          Achmad Dzaki Habibullah Al Azhar
        </h1>
        <p className="mt-2 max-w-xl text-zinc-600">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Sapiente,
          placeat. Ex ipsum maiores deleniti est enim possimus ab aliquid iste?
        </p>

        <Counter />
      </div>
    </div>
  );
}
