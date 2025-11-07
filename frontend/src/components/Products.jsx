import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: '', price: '' });
  const API = import.meta.env.VITE_PRODUCTS_API || 'http://ip:4002';

  useEffect(() => {
    fetchProducts();
  }, []);

  // Récupère la liste des produits
  async function fetchProducts() {
    try {
      const res = await axios.get(`${API}/products`);
      setProducts(res.data);
    } catch (err) {
      console.error('Erreur fetch products:', err);
      alert('Impossible de récupérer les produits');
    }
  }

  // Ajoute un produit
  async function add() {
    const priceNum = parseFloat(form.price);
    if (!form.name || isNaN(priceNum)) {
      return alert('Remplir tous les champs correctement');
    }

    try {
      await axios.post(`${API}/products`, { name: form.name, price: priceNum });
      setForm({ name: '', price: '' }); // reset form
      fetchProducts(); // rafraîchit la liste
    } catch (err) {
      console.error('Erreur ajout produit:', err);
      alert('Impossible d\'ajouter le produit');
    }
  }

  return (
    <div className="border p-4 rounded shadow">
      <h2 className="text-xl font-semibold mb-2">Products</h2>

      <ul className="mb-3">
        {products.map(p => (
          <li key={p.id} className="py-1">
            {p.name} — ${p.price}
          </li>
        ))}
      </ul>

      <div className="flex flex-col gap-2">
        <input
          className="border p-2 rounded w-full"
          placeholder="Nom"
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
        />
        <input
          className="border p-2 rounded w-full"
          placeholder="Prix"
          type="number"
          step="0.01"
          value={form.price}
          onChange={e => setForm({ ...form, price: e.target.value })}
        />
        <button
          className="bg-green-600 text-white px-4 py-2 rounded mt-1"
          onClick={add}
        >
          Ajouter
        </button>
      </div>
    </div>
  );
}

