"use client";
// "use client" WAJIB di baris paling atas.
// Alasannya: komponen ini memakai useState dan onClick (interaksi di browser).
// Komponen yang punya interaksi harus menjadi Client Component.

import { useState } from "react";

export default function Counter() {
  // count = nilai sekarang, setCount = fungsi untuk mengubah nilainya
  // 0 = nilai awal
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
    <div className="mt-8 rounded-xl border border-zinc-200 p-6 text-center">
      <h2 className="text-lg font-semibold text-black">Counter</h2>
      {/* {count} menampilkan nilai variabel di dalam JSX */}
      <p className="mt-2 text-4xl font-bold text-black">{count}</p>

      <div className="mt-4 flex justify-center gap-2">
        <button
          onClick={tambah}
          className="rounded-md bg-black px-4 py-2 text-sm font-medium text-white hover:opacity-80"
        >
          Tambah
        </button>
        <button
          onClick={kurangi}
          className="rounded-md bg-zinc-100 px-4 py-2 text-sm font-medium text-zinc-800 hover:bg-zinc-200"
        >
          Kurangi
        </button>
        <button
          onClick={reset}
          className="rounded-md bg-zinc-100 px-4 py-2 text-sm font-medium text-zinc-800 hover:bg-zinc-200"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
