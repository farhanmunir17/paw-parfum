"use client";

import { useState } from "react";

interface Parfum {
  id: number;
  nama: string;
  kategori: string;
  harga: number;
  foto?: string; // simpan URL foto
}

export default function KelolaParfumPage() {
  const [parfums, setParfums] = useState<Parfum[]>([]);
  const [nama, setNama] = useState("");
  const [kategori, setKategori] = useState("");
  const [harga, setHarga] = useState<number | string>("");
  const [foto, setFoto] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [editId, setEditId] = useState<number | null>(null);

  const handleAddOrUpdate = () => {
    if (!nama || !kategori || !harga)
      return alert("Lengkapi semua data parfum!");

    const fotoURL = preview || "";

    if (editId) {
      setParfums(
        parfums.map((p) =>
          p.id === editId ? { ...p, nama, kategori, harga: Number(harga), foto: fotoURL } : p
        )
      );
      setEditId(null);
    } else {
      const newParfum: Parfum = {
        id: Date.now(),
        nama,
        kategori,
        harga: Number(harga),
        foto: fotoURL,
      };
      setParfums([...parfums, newParfum]);
    }

    // reset form
    setNama("");
    setKategori("");
    setHarga("");
    setFoto(null);
    setPreview(null);
  };

  const handleEdit = (id: number) => {
    const parfum = parfums.find((p) => p.id === id);
    if (parfum) {
      setNama(parfum.nama);
      setKategori(parfum.kategori);
      setHarga(parfum.harga);
      setPreview(parfum.foto || null);
      setEditId(id);
    }
  };

  const handleDelete = (id: number) => {
    setParfums(parfums.filter((p) => p.id !== id));
  };

  const handleFotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFoto(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-100 to-blue-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-extrabold text-center text-violet-700 mb-10 drop-shadow-md">
          Kelola Parfum 💎
        </h1>

        {/* FORM TAMBAH / EDIT */}
        <div className="bg-white shadow-2xl rounded-2xl p-8 mb-10 border border-violet-100">
          <h2 className="text-2xl font-bold text-violet-700 mb-6">
            {editId ? "Edit Parfum" : "Tambah Parfum Baru"}
          </h2>

          <div className="space-y-5">
            {/* Nama */}
            <div>
              <label className="block text-black font-medium mb-1">
                Nama Parfum
              </label>
              <input
                type="text"
                placeholder="Masukkan nama parfum"
                value={nama}
                onChange={(e) => setNama(e.target.value)}
                className="w-full p-3 rounded-lg border border-black text-black focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
            </div>

            {/* Kategori */}
            <div>
              <label className="block text-black font-medium mb-1">
                Kategori
              </label>
              <select
                value={kategori}
                onChange={(e) => setKategori(e.target.value)}
                className="w-full p-3 rounded-lg border border-black text-black focus:outline-none focus:ring-2 focus:ring-violet-500"
              >
                <option value="">Pilih kategori</option>
                <option value="Best Seller">Best Seller</option>
                <option value="Top Seller">Top Seller</option>
              </select>
            </div>

            {/* Harga */}
            <div>
              <label className="block text-black font-medium mb-1">
                Harga (Rp)
              </label>
              <input
                type="number"
                placeholder="Masukkan harga parfum"
                value={harga}
                onChange={(e) => setHarga(e.target.value)}
                className="w-full p-3 rounded-lg border border-black text-black focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
            </div>

            {/* Foto */}
            <div>
              <label className="block text-black font-medium mb-1">
                Foto Parfum
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={handleFotoChange}
                className="w-full p-3 rounded-lg border border-black text-black bg-white focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
              {preview && (
                <div className="mt-3">
                  <img
                    src={preview}
                    alt="Preview Parfum"
                    className="w-40 h-40 object-cover rounded-xl border border-gray-300 shadow-md"
                  />
                </div>
              )}
            </div>

            {/* Tombol */}
            <button
              onClick={handleAddOrUpdate}
              className={`${
                editId
                  ? "bg-green-600 hover:bg-green-700"
                  : "bg-violet-600 hover:bg-violet-700"
              } text-white font-semibold px-6 py-3 rounded-lg transition-all shadow-md`}
            >
              {editId ? "Simpan Perubahan" : "Tambah"}
            </button>
          </div>
        </div>

        {/* TABEL DATA */}
        <div className="bg-white shadow-2xl rounded-2xl overflow-hidden border border-violet-100">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gradient-to-r from-violet-600 to-blue-500 text-white">
                <th className="py-3 px-4 text-left">Nama</th>
                <th className="py-3 px-4 text-left">Kategori</th>
                <th className="py-3 px-4 text-left">Harga</th>
                <th className="py-3 px-4 text-left">Foto</th>
                <th className="py-3 px-4 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {parfums.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="py-6 text-gray-500 italic text-center bg-gray-50"
                  >
                    Belum ada parfum
                  </td>
                </tr>
              ) : (
                parfums.map((p) => (
                  <tr
                    key={p.id}
                    className="border-t hover:bg-violet-50 transition"
                  >
                    <td className="py-3 px-4 text-gray-800 font-medium">
                      {p.nama}
                    </td>
                    <td className="py-3 px-4 text-gray-700">{p.kategori}</td>
                    <td className="py-3 px-4 text-gray-700">
                      Rp {p.harga.toLocaleString("id-ID")}
                    </td>
                    <td className="py-3 px-4">
                      {p.foto ? (
                        <img
                          src={p.foto}
                          alt={p.nama}
                          className="w-16 h-16 rounded-lg object-cover border"
                        />
                      ) : (
                        <span className="text-gray-400 italic">Tidak ada foto</span>
                      )}
                    </td>
                    <td className="py-3 px-4 flex gap-2 justify-center">
                      <button
                        onClick={() => handleEdit(p.id)}
                        className="bg-amber-500 hover:bg-amber-600 text-white px-3 py-1 rounded-lg transition"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(p.id)}
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg transition"
                      >
                        Hapus
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
