// app/page.tsx
"use client";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-50 to-purple-100 text-center p-6">
      <h1 className="text-4xl font-bold text-indigo-700 mb-4">
        Selamat Datang di Parfum Store ✨
      </h1>
      <p className="text-gray-700 max-w-xl mb-8">
        Parfum Store menyediakan koleksi parfum eksklusif dengan aroma terbaik.
        Nikmati pengalaman belanja parfum yang mudah dan cepat — kelola stok parfummu langsung dari website ini.
      </p>
      <button
        onClick={() => router.push("/kelola")}
        className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg shadow-lg transition-all"
      >
        Kelola Parfum
      </button>
    </main>
  );
}
