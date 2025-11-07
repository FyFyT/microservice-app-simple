import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function Users() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: '', email: '' });
  const API = import.meta.env.VITE_USERS_API || 'http://51.83.100.124:4001';

  useEffect(() => { fetchUsers(); }, []);

  async function fetchUsers() {
    const res = await axios.get(`${API}/users`);
    setUsers(res.data);
  }

  async function add() {
    if (!form.name || !form.email) return alert('Remplir tous les champs');
    await axios.post(`${API}/users`, form);
    setForm({ name: '', email: '' });
    fetchUsers();
  }

  return (
    <div className="border p-4 rounded shadow">
      <h2 className="text-xl font-semibold mb-2">Users</h2>
      <ul className="mb-3">
        {users.map(u => <li key={u.id} className="py-1">{u.name} — {u.email}</li>)}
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
          placeholder="Email"
          value={form.email}
          onChange={e => setForm({ ...form, email: e.target.value })}
        />
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded mt-1"
          onClick={add}
        >
          Ajouter
        </button>
      </div>
    </div>
  );
}

