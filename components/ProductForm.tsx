"use client";
import React, { useState } from "react";
import { Product } from "../types/product";

interface ProductFormProps {
  onAdd: (product: Omit<Product, "id">) => void;
}

const ProductForm: React.FC<ProductFormProps> = ({ onAdd }) => {
  const [form, setForm] = useState({ name: "", brand: "", price: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.brand || !form.price) {
      alert("Semua field wajib diisi!");
      return;
    }
    onAdd({ name: form.name, brand: form.brand, price: Number(form.price) });
    setForm({ name: "", brand: "", price: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div>
        <label className="block font-semibold">Nama Parfum</label>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          className="border rounded p-2 w-full"
        />
      </div>
      <div>
        <label className="block font-semibold">Merek</label>
        <input
          type="text"
          name="brand"
          value={form.brand}
          onChange={handleChange}
          className="border rounded p-2 w-full"
        />
      </div>
      <div>
        <label className="block font-semibold">Harga (Rp)</label>
        <input
          type="number"
          name="price"
          value={form.price}
          onChange={handleChange}
          className="border rounded p-2 w-full"
        />
      </div>
      <button
        type="submit"
        className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded"
      >
        Tambah
      </button>
    </form>
  );
};

export default ProductForm;
