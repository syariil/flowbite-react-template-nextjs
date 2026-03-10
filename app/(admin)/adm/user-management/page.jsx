"use client";

import {
  Users,
  Plus,
  Search,
  Pencil,
  Trash2,
  Shield,
  UserCog,
  X,
} from "lucide-react";
import { useState, useEffect } from "react";

export default function UserManagement() {
  const [search, setSearch] = useState("");
  const [sortAsc, setSortAsc] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteModal, setDeleteModal] = useState(null);
  const [editingUser, setEditingUser] = useState(null);
  const [page, setPage] = useState(1);
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({
    username: "",
    role: "",
    password: "",
    name: "",
  });

  async function fetchUsers() {
    try {
      const res = await fetch("/api/users");
      const data = await res.json();

      if (data.success) {
        setUsers(data.data);
      }
    } catch (error) {
      console.error(error);
    }
  }

  const filteredUsers = users.filter((user) =>
    user.username.toLowerCase().includes(search.toLowerCase()),
  );

  useEffect(() => {
    fetchUsers();
  }, []);

  async function handleSave() {
    try {
      const method = editingUser ? "PUT" : "POST";

      const res = await fetch("/api/users", {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: editingUser?.id,
          ...form,
        }),
      });

      const data = await res.json();

      if (!data.success) {
        alert(data.message);
        return;
      }

      fetchUsers();
      setModalOpen(false);
    } catch (error) {
      console.error(error);
    }
  }

  async function handleDelete() {
    await fetch(`/api/users?id=${deleteModal.id}`, {
      method: "DELETE",
    });

    fetchUsers();
    setDeleteModal(null);
  }

  return (
    <div className="min-h-screen relative overflow-hidden  bg-gradient-to-r from-indigo-500/30 via-sky-500/30 to-emerald-500/30 shadow-2xl">
      <div className="min-h-screen bg-gradient-to-br  dark:from-slate-950 dark:to-slate-900 py-12 px-6">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* HEADER */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-2xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                <Users size={22} />
              </div>
              <div>
                <h1 className="text-2xl font-semibold text-slate-800 dark:text-white">
                  User Management
                </h1>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Kelola akses dan peran pengguna sistem
                </p>
              </div>
            </div>

            <button
              onClick={() => {
                setEditingUser(null);
                setModalOpen(true);
              }}
              className="flex items-center gap-2 px-5 py-3 rounded-xl 
          bg-indigo-600 text-white font-medium shadow-lg 
          hover:bg-indigo-700 active:scale-95 transition">
              <Plus size={16} />
              Tambah User
            </button>
          </div>

          {/* STATS */}
          <div className="grid md:grid-cols-3 gap-6">
            {[{ label: "Total Users", value: users.length }].map((stat, i) => (
              <div
                key={i}
                className="bg-slate-100 dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-800">
                <div className="text-sm text-slate-500 dark:text-slate-400">
                  {stat.label}
                </div>
                <div className="text-2xl font-semibold text-slate-800 dark:text-white mt-2">
                  {stat.value}
                </div>
              </div>
            ))}
          </div>

          {/* SEARCH */}
          <div className="relative">
            <Search
              size={16}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              placeholder="Cari username..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-2xl 
            border border-slate-300 dark:border-slate-700
            bg-white dark:bg-slate-900
            text-slate-700 dark:text-white
            focus:ring-2 focus:ring-indigo-500
            transition shadow-sm"
            />
          </div>

          {/* TABLE */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-lg border border-slate-200 dark:border-slate-800 overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 dark:bg-slate-800 text-slate-500 uppercase text-xs tracking-wider">
                <tr>
                  <th className="px-6 py-4 text-left">Name</th>
                  <th className="px-6 py-4 text-left">Username</th>
                  <th className="px-6 py-4 text-left">Role</th>
                  <th className="px-6 py-4 text-right">Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredUsers.map((user) => (
                  <tr
                    key={user.id}
                    className="border-b border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition">
                    <td className="px-6 py-4 font-medium text-slate-800 dark:text-white">
                      {user.name}
                    </td>
                    <td className="px-6 py-4 font-medium text-slate-800 dark:text-white">
                      {user.username}
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium 
                    ${
                      user.role == "Admin"
                        ? "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400"
                        : "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                    }`}>
                        {user.role}
                      </span>
                    </td>

                    <td className="px-6 py-4 text-right flex justify-end gap-4">
                      <button
                        className="text-slate-500 hover:text-indigo-600 transition"
                        onClick={() => {
                          setEditingUser(user);

                          setForm({
                            username: user.username,
                            role: user.role,
                            password: user.password,
                            name: user.name,
                          });

                          setModalOpen(true);
                        }}>
                        <Pencil size={16} />
                      </button>
                      <button
                        className="text-slate-500 hover:text-rose-600 transition"
                        onClick={() => {
                          setDeleteModal(user);
                        }}>
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ADD / EDIT MODAL */}
        {modalOpen && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 w-full max-w-md space-y-6 shadow-2xl">
              <div className="flex justify-between items-center">
                <h2 className="text-lg font-semibold text-black dark:text-white">
                  {editingUser ? "Edit User" : "Tambah User"}
                </h2>
                <button
                  onClick={() => setModalOpen(false)}
                  className="text-red-600 hover:text-red-400">
                  <X size={18} />
                </button>
              </div>

              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="name"
                className="w-full px-4 py-3 rounded-xl border bg-slate-50 dark:bg-slate-950 text-black dark:text-white border-slate-300 dark:border-slate-800 focus:outline-none focus:border-blue-500 dark:focus:border-blue-400 transition"
              />
              <input
                type="text"
                value={form.username}
                onChange={(e) => setForm({ ...form, username: e.target.value })}
                placeholder="Username"
                className="w-full px-4 py-3 rounded-xl border bg-slate-50 dark:bg-slate-950 text-black dark:text-white border-slate-300 dark:border-slate-800 focus:outline-none focus:border-blue-500 dark:focus:border-blue-400 transition"
              />

              <input
                type="text"
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                placeholder="role"
                className=" w-full px-4 py-3 rounded-xl border bg-slate-100 dark:bg-slate-950 text-black dark:text-white border-slate-300 dark:border-slate-800 focus:outline-none focus:border-blue-500 dark:focus:border-blue-400 transition"
              />

              <input
                type="password"
                placeholder="Password"
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border bg-slate-50 dark:bg-slate-950 text-black dark:text-white border-slate-300 dark:border-slate-800 focus:outline-none focus:border-blue-500 dark:focus:border-blue-400 transition"
              />
              {/* {!editingUser && (
            )} */}

              <button
                onClick={handleSave}
                className="w-full py-3 rounded-xl bg-indigo-600 text-white">
                Simpan
              </button>
            </div>
          </div>
        )}

        {/* DELETE MODAL */}
        {deleteModal && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
            <div className="bg-white dark:bg-slate-900 rounded-3xl dark:text-white text-black p-8 w-full max-w-md space-y-6 shadow-2xl">
              <h2 className="text-lg font-semibold">
                Hapus user{" "}
                <span className="text-red-600 dark:text-red-500">
                  {" "}
                  {deleteModal.username}{" "}
                </span>{" "}
                ?
              </h2>
              <div className="flex justify-end gap-4">
                <button
                  onClick={() => setDeleteModal(null)}
                  className="px-4 py-2 border rounded-xl">
                  Batal
                </button>
                <button
                  onClick={handleDelete}
                  className="px-4 py-2 bg-rose-600 text-white rounded-xl">
                  Hapus
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
