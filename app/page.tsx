"use client";

import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* Background foto parfum */}
      <Image
        src="https://images.unsplash.com/photo-1600185365885-cdf3b1f1eac9?auto=format&fit=crop&w=1920&q=80"
        alt="Perfume Background"
        fill
        className="object-cover brightness-75"
        priority
      />

      {/* Efek gradien atas background */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10"></div>

      {/* Overlay konten */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-6 z-20">
        <h1 className="text-5xl font-extrabold mb-4 drop-shadow-lg">
          BOSH PARFUME
        </h1>
        <p className="text-lg max-w-2xl mb-8 opacity-90">
          Blessing of Sharing Happiness.
        </p>

        <Link
          href="/kelola"
          className="px-6 py-3 bg-violet-600 hover:bg-violet-700 rounded-full text-lg font-semibold transition-all shadow-lg"
        >
          Kelola Parfum →
        </Link>
      </div>
    </div>
  );
}
