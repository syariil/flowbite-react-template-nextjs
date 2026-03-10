"use client";

import { db } from "@/lib/db";
import { useEffect, useState } from "react";

export default function ConfigBarge() {
  const [showSuccess, setShowSuccess] = useState(false);
  // config
  const [nameChecker, setNameChecker] = useState("");
  const [dateActivity, setDateActivity] = useState("");
  const [shift, setShift] = useState("");
  const [gate1, setGate1] = useState("");
  const [gate2, setGate2] = useState("");
  const [gate3, setGate3] = useState("");
  const [gate4, setGate4] = useState("");

  // load config
  async function loadConfig() {
    const data = await db.configC.get(1);

    if (data) {
      setNameChecker(data.nameChecker || "");
      setDateActivity(data.dateActivity || "");
      setShift(data.shift || "");
      setGate1(data.gate1 || "");
      setGate2(data.gate2 || "");
      setGate3(data.gate3 || "");
      setGate4(data.gate4 || "");
    }
  }

  useEffect(() => {
    loadConfig();
  }, []);

  async function handleConfig() {
    await db.configC.put({
      id: 1,
      nameChecker,
      dateActivity,
      shift,
      gate1,
      gate2,
      gate3,
      gate4,
      updated_at: new Date().toISOString(),
    });

    setShowSuccess(true);
  }

  return (
    <main className="min-h-screen bg-linear-to-br dark:from-slate-950 dark:via-slate-800 dark:to-slate-950 dark:text-slate-100 from-slate-50 via-slate-300 to-slate-50 p-8">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-3 md:mb-8">
          <h1 className="text-2xl md:text-4xl font-bold tracking-tight">
            System Configuration Barging
          </h1>
        </div>

        {/* Card */}
        <div
          className="dark:bg-slate-950 dark:text-white bg-slate-200 text-black border dark:border-slate-700/60 border-slate-700 
      rounded-2xl p-4 md:p-8 shadow-xl space-y-3 md:space-y-6">
          {/* Checker Name */}
          <div className="flex flex-col gap-2">
            <label className="text-sm dark:text-slate-300 text-slate-600">
              Name Checker
            </label>
            <input
              type="text"
              value={nameChecker}
              onChange={(e) => setNameChecker(e.target.value)}
              placeholder="Contoh: Jumran"
              className="bg-slate-200 dark:bg-slate-900 border border-slate-700  
            p-3 rounded-lg focus:outline-none 
            focus:ring-2 focus:ring-blue-500/60 
            transition"
            />
          </div>
          {/* Date */}
          <div className="flex flex-col gap-2">
            <label className="text-sm dark:text-slate-300 text-slate-600">
              Activity Date
            </label>
            <input
              type="date"
              value={dateActivity}
              onChange={(e) => setDateActivity(e.target.value)}
              className="bg-slate-200 dark:bg-slate-900 border border-slate-700 
            p-3 rounded-lg focus:outline-none 
            focus:ring-2 focus:ring-blue-500/60 
            transition"
            />
          </div>

          {/* Shift */}
          <div className="flex flex-col gap-2">
            <label className="text-sm dark:text-slate-300 text-slate-600">
              Shift
            </label>
            <input
              type="text"
              value={shift}
              onChange={(e) => setShift(e.target.value)}
              placeholder="Contoh: Shift A"
              className="bg-slate-200 dark:bg-slate-900 border border-slate-700  
            p-3 rounded-lg focus:outline-none 
            focus:ring-2 focus:ring-blue-500/60 
            transition"
            />
          </div>

          {/* gate */}
          <div className="flex flex-col gap-2">
            <label className="text-sm dark:text-slate-300 text-slate-600">
              Gate 1
            </label>
            <input
              type="text"
              placeholder="Contoh Ayoda 3301"
              value={gate1}
              onChange={(e) => setGate1(e.target.value)}
              className="bg-slate-200 dark:bg-slate-900 border border-slate-700 
            p-3 rounded-lg focus:outline-none 
            focus:ring-2 focus:ring-blue-500/60 
            transition"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm dark:text-slate-300 text-slate-600">
              Gate 2
            </label>
            <input
              type="text"
              placeholder="Contoh Ayoda 3301"
              value={gate2}
              onChange={(e) => setGate2(e.target.value)}
              className="bg-slate-200 dark:bg-slate-900 border border-slate-700 
            p-3 rounded-lg focus:outline-none 
            focus:ring-2 focus:ring-blue-500/60 
            transition"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm dark:text-slate-300 text-slate-600">
              Gate 3
            </label>
            <input
              type="text"
              placeholder="Contoh Ayoda 3301"
              value={gate3}
              onChange={(e) => setGate3(e.target.value)}
              className="bg-slate-200 dark:bg-slate-900 border border-slate-700 
            p-3 rounded-lg focus:outline-none 
            focus:ring-2 focus:ring-blue-500/60 
            transition"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm dark:text-slate-300 text-slate-600">
              Gate 4
            </label>
            <input
              type="text"
              placeholder="Contoh Ayoda 3301"
              value={gate4}
              onChange={(e) => setGate4(e.target.value)}
              className="bg-slate-200 dark:bg-slate-900 border border-slate-700 
            p-3 rounded-lg focus:outline-none 
            focus:ring-2 focus:ring-blue-500/60 
            transition"
            />
          </div>

          {/* Save Button */}
          <div className="pt-4">
            <button
              onClick={handleConfig}
              className="w-full bg-gradient-to-r 
            dark:from-blue-600 dark:to-cyan-500 
            dark:hover:from-blue-500 dark:hover:to-cyan-400 from-blue-300 to-cyan-500 hover:from-blue-200 hover:to-cyan-400 text-black dark:text-white 
            transition py-3 rounded-lg 
            font-semibold shadow-lg">
              Simpan Konfigurasi
            </button>
          </div>
        </div>
      </div>

      {showSuccess && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm 
   flex items-center justify-center z-50">
          <div
            className="bg-[#111827] border border-slate-700 
    rounded-2xl p-8 w-96 shadow-2xl 
    animate-[fadeIn_.2s_ease-out]">
            <div className="flex flex-col items-center text-center gap-4">
              <div
                className="w-16 h-16 rounded-full 
        bg-emerald-500/20 flex items-center 
        justify-center border border-emerald-500/40">
                <span className="text-2xl text-emerald-400">✓</span>
              </div>

              <h2 className="text-xl font-semibold">
                Konfigurasi Berhasil Disimpan
              </h2>

              <p className="text-sm text-slate-400">
                Perubahan konfigurasi telah diperbarui.
              </p>

              <button
                onClick={() => setShowSuccess(false)}
                className="mt-4 px-6 py-2 
          bg-gradient-to-r from-blue-600 to-cyan-500 
          hover:from-blue-500 hover:to-cyan-400 
          rounded-lg transition font-medium">
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
