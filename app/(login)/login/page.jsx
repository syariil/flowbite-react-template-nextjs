"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(e) {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();
      setLoading(false);

      if (!res.ok) {
        setError(data.message);
        return;
      }

      const role = data.user.role;
      const [mainRole, division] = role.split("_");

      if (mainRole === "checker") {
        router.push("/checker/config-barge");
        return;
      }

      if (mainRole === "admin") {
        router.push("/adm");
        return;
      }
    } catch (error) {
      console.error(error);
      setLoading(false);
      setError("Terjadi kesalahan server");
    }
  }

  return (
    <div className="w-full max-w-md bg-slate-800 p-8 rounded-2xl shadow-xl text-white">
      <h1 className="text-2xl font-bold mb-6 text-center capitalize">
        Login System CCR System
      </h1>
      {error && (
        <div className="bg-red-500/20 border border-red-500 text-red-300 p-3 rounded-lg text-sm mb-4">
          {error}
        </div>
      )}
      <form onSubmit={handleLogin} className="space-y-4">
        <div>
          <label className="block mb-1 text-sm">Username</label>
          <input
            type="text"
            className="w-full p-3 rounded-lg bg-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="block mb-1 text-sm">Password</label>
          <input
            type="password"
            className="w-full p-3 rounded-lg bg-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button
          type="submit"
          className="w-full p-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition"
          disabled={loading}>
          {loading ? "Memproses..." : "Login"}
        </button>
      </form>
    </div>
  );
}
