"use client";
import React, { useState } from "react";
import { Product } from "../types/product";

interface ProductTableProps {
  products: Product[];
  onUpdate: (id: number, updatedData: Partial<Product>) => void;
  onDelete: (id: number) => void;
}

const ProductTable: React.FC<ProductTableProps> = ({
  products,
  onUpdate,
  onDelete,
}) => {
  const [editId, setEditId] = useState<number | null>(null);
  const [editForm, setEditForm] = useState<Partial<Product>>({});

  const handleSave = () => {
    if (editId !== null) {
      onUpdate(editId, editForm);
      setEditId(null);
    }
  };

  return (
    <table className="w-full border-collapse">
      <thead>
        <tr className="bg-indigo-200 text-gray-800">
          <th className="p-2 border">Nama</th>
          <th className="p-2 border">Merek</th>
          <th className="p-2 border">Harga</th>
          <th className="p-2 border">Aksi</th>
        </tr>
      </thead>
      <tbody>
        {products.length === 0 ? (
          <tr>
            <td colSpan={4} className="text-center text-gray-500 py-4">
              Belum ada parfum
            </td>
          </tr>
        ) : (
          products.map((p) => (
            <tr key={p.id} className="border-b hover:bg-gray-50">
              <td className="p-2 border">
                {editId === p.id ? (
                  <input
                    value={editForm.name || ""}
                    onChange={(e) =>
                      setEditForm({ ...editForm, name: e.target.value })
                    }
                    className="border rounded p-1"
                  />
                ) : (
                  p.name
                )}
              </td>
              <td className="p-2 border">
                {editId === p.id ? (
                  <input
                    value={editForm.brand || ""}
                    onChange={(e) =>
                      setEditForm({ ...editForm, brand: e.target.value })
                    }
                    className="border rounded p-1"
                  />
                ) : (
                  p.brand
                )}
              </td>
              <td className="p-2 border">
                {editId === p.id ? (
                  <input
                    type="number"
                    value={editForm.price || 0}
                    onChange={(e) =>
                      setEditForm({ ...editForm, price: Number(e.target.value) })
                    }
                    className="border rounded p-1"
                  />
                ) : (
                  `Rp ${p.price}`
                )}
              </td>
              <td className="p-2 border text-center">
                {editId === p.id ? (
                  <button
                    onClick={handleSave}
                    className="bg-green-500 text-white px-2 py-1 rounded"
                  >
                    Simpan
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setEditId(p.id);
                      setEditForm(p);
                    }}
                    className="bg-yellow-400 px-2 py-1 rounded"
                  >
                    Edit
                  </button>
                )}
                <button
                  onClick={() => onDelete(p.id)}
                  className="bg-red-500 text-white px-2 py-1 ml-2 rounded"
                >
                  Hapus
                </button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
};

export default ProductTable;
