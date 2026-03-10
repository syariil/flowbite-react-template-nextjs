"use client";

import { useState, useEffect } from "react";
import { CalendarDays, Filter, RotateCcw } from "lucide-react";

export default function AdminDashboard() {
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0],
  );
  const [selectedShift, setSelectedShift] = useState("DAY");
  const [dashboard, setDashboard] = useState(null);
  const [configCCR, setConfigCCR] = useState(null);

  const summary = {
    unitRunning: 24,
    confirmChecker: 7,
  };

  async function fetchDashboard() {
    try {
      const res = await fetch(
        `/api/dashboard?date=${selectedDate}&shift=${selectedShift}`,
      );

      if (!res.ok) {
        throw new Error("Response API error");
      }

      const data = await res.json();
      setDashboard(data);
    } catch (error) {
      console.error("Dashboard error:", error);
    }
  }

  async function fetchConfig() {
    try {
      const res = await fetch("/api/config-ccr");

      if (!res.ok) {
        throw new Error("Response API error");
      }

      const result = await res.json();

      if (result.success) {
        setConfigCCR(result.data);
      }
    } catch (error) {
      console.log("error:", error.message);
    }
  }

  function presentage(target, actual) {
    const presentage = (actual / target) * 100;

    const persen = presentage < 100 ? presentage : 100;
    const actualPersen = presentage.toFixed(2);

    return [persen, actualPersen];
  }

  function formatDate(dateString) {
    if (!dateString) return "";

    const date = new Date(dateString);

    return date.toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "long", // bisa ganti "short"
      year: "numeric",
    });
  }

  useEffect(() => {
    fetchDashboard();
    fetchConfig();
  }, [selectedDate, selectedShift]);

  const actual = dashboard?.totalVessel || 0;
  const target = configCCR?.planVessel || 0;
  const presentages = presentage(target, actual);
  const actualTonnage = dashboard?.totalTonnage || 0;
  const targetTonnage = configCCR?.planTonnage || 0;
  const presentagesTonnage = presentage(targetTonnage, actualTonnage);

  return (
    <div className="min-h-screen relative overflow-hidden  bg-gradient-to-r from-indigo-500/30 via-sky-500/30 to-emerald-500/30 shadow-2xl">
      <div className="min-h-screen p-6 space-y-8  dark:bg-slate-950">
        {/* Header */}
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-black dark:text-white">
            Admin Dashboard
          </h1>
        </div>

        {/* Filter Section */}
        {/* SaaS Filter Section */}
        <div className="relative overflow-hidden rounded-3xl p-px bg-gradient-to-r from-emerald-500/30 via-sky-500/30 to-indigo-500/30 shadow-xl">
          <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-3xl p-6">
            {/* Header */}

            <div className="flex flex-col md:flex-row md:items-end gap-6">
              {/* Date */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Date
                </label>
                <div className="relative">
                  <CalendarDays
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="pl-10 pr-4 py-2.5 w-55 rounded-xl 
            border border-slate-300 dark:border-slate-700
            bg-white dark:bg-slate-950
            text-slate-700 dark:text-white
            focus:ring-2 focus:ring-emerald-500 
            focus:border-emerald-500
            transition-all duration-200 shadow-sm"
                  />
                </div>
              </div>

              {/* Shift */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Shift
                </label>

                <select
                  value={selectedShift}
                  onChange={(e) => setSelectedShift(e.target.value)}
                  className="px-4 py-2.5 w-50 rounded-xl
          border border-slate-300 dark:border-slate-700
          bg-white dark:bg-slate-950
          text-slate-700 dark:text-white
          focus:ring-2 focus:ring-sky-500 
          focus:border-sky-500
          transition-all duration-200 shadow-sm">
                  <option value="DAY">DAY</option>
                  <option value="NIGHT">NIGHT</option>
                </select>
              </div>

              {/* Reset Button */}
              <button
                onClick={() => {
                  setSelectedDate(new Date().toISOString().split("T")[0]);
                  setSelectedShift("All");
                }}
                className="md:ml-auto flex items-center gap-2 px-4 py-2.5 
        rounded-xl bg-rose-500 text-white text-sm font-medium
        hover:bg-rose-600 active:scale-95
        transition-all duration-200 shadow-md hover:shadow-lg">
                <RotateCcw size={16} />
                Reset Filter
              </button>
            </div>

            {/* Active Filter Badge */}
            <div className="mt-6 flex flex-wrap items-center gap-3 text-sm">
              <span className="text-slate-400">Active Filter:</span>

              <div className="px-3 py-1.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-medium">
                {formatDate(selectedDate)}
              </div>

              <div className="px-3 py-1.5 rounded-full bg-sky-500/10 text-sky-600 dark:text-sky-400 font-medium">
                {selectedShift}
              </div>
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white dark:bg-slate-800 border border-white dark:border-slate-800 p-6 rounded-2xl shadow-md">
            <p className="text-sm text-slate-500 dark:text-slate-300">
              Unit Running
            </p>
            <h2 className="text-3xl font-bold text-emerald-600 dark:text-emerald-400 mt-2">
              {dashboard?.unitRunning || 0} Unit
            </h2>
          </div>

          <div className="bg-white dark:bg-slate-800 border border-white dark:border-slate-800 p-6 rounded-2xl shadow-md">
            <p className="text-sm text-slate-500 dark:text-slate-300">
              Plan Unit Running
            </p>
            <h2 className="text-3xl font-bold text-emerald-600 dark:text-emerald-400 mt-2">
              {summary.confirmChecker} Unit
            </h2>
          </div>

          {/* <div className="bg-white dark:bg-slate-800 border border-white dark:border-slate-800 p-6 rounded-2xl shadow-md">
          <p className="text-sm text-slate-500 dark:text-slate-300">
            
          </p>
          <h2 className="text-3xl font-bold text-blue-600 dark:text-blue-400 mt-2">
            9.5 Hours
          </h2>
        </div>
        <div className="bg-white dark:bg-slate-800 border border-white dark:border-slate-800 p-6 rounded-2xl shadow-md">
          <p className="text-sm text-slate-500 dark:text-slate-300">Stand By</p>
          <h2 className="text-3xl font-bold text-blue-600 dark:text-blue-400 mt-2">
            2.5 Hours
          </h2>
        </div> */}
        </div>

        {/* Vessel & Tonnage Achievement */}
        <div className="w-full mx-auto">
          <div className="flex flex-col md:flex-row gap-6">
            {/* Vessel Achievement */}
            <div className="flex-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-6 rounded-2xl shadow-xl">
              <h3 className="text-xl md:text-2xl font-semibold tracking-tight text-slate-800 dark:text-white mb-6">
                Vessel Achievement
              </h3>

              <div className="space-y-5">
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-300">
                      Aktual
                    </p>
                    <div className="flex items-baseline gap-1">
                      <span className="font-mono text-3xl font-bold tabular-nums text-emerald-600 dark:text-emerald-400">
                        {actual}
                      </span>
                      <span className="text-sm text-slate-500 dark:text-slate-300">
                        vessel
                      </span>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-300">
                      Target
                    </p>
                    <div className="flex items-baseline gap-1 justify-end">
                      <span className="font-mono text-3xl font-bold tabular-nums text-sky-600 dark:text-sky-400">
                        {target}
                      </span>
                      <span className="text-sm text-slate-500 dark:text-slate-300">
                        vessel
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="relative w-full bg-slate-200 dark:bg-slate-900 rounded-full h-4 overflow-hidden">
                    <div
                      className="h-4 rounded-full bg-gradient-to-r from-emerald-500 to-sky-500 transition-all duration-700 ease-out"
                      style={{ width: `${presentages[0]}%` }}
                    />
                  </div>

                  <span className="font-mono text-base font-semibold tabular-nums text-slate-700 dark:text-slate-200 w-14 text-right">
                    {presentages[1]}%
                  </span>
                </div>
              </div>
            </div>

            {/* Tonnage Achievement */}
            <div className="flex-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-6 rounded-2xl shadow-xl">
              <h3 className="text-xl md:text-2xl font-semibold tracking-tight text-slate-800 dark:text-white mb-6">
                Tonnage Achievement
              </h3>

              <div className="space-y-5">
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-300">
                      Aktual
                    </p>
                    <div className="flex items-baseline gap-1">
                      <span className="font-mono text-3xl font-bold tabular-nums text-emerald-600 dark:text-emerald-400">
                        {actualTonnage.toFixed(2)}
                      </span>
                      <span className="text-sm text-slate-500 dark:text-slate-300">
                        tonnage
                      </span>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-300">
                      Target
                    </p>
                    <div className="flex items-baseline gap-1 justify-end">
                      <span className="font-mono text-3xl font-bold tabular-nums text-sky-600 dark:text-sky-400">
                        {targetTonnage}
                      </span>
                      <span className="text-sm text-slate-500 dark:text-slate-300">
                        tonnage
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="relative w-full bg-slate-200 dark:bg-slate-900 rounded-full h-4 overflow-hidden">
                    <div
                      className="h-4 rounded-full bg-gradient-to-r from-emerald-500 to-sky-500 transition-all duration-700 ease-out"
                      style={{ width: `${presentagesTonnage[0]}%` }}
                    />
                  </div>

                  <span className="font-mono text-base font-semibold tabular-nums text-slate-700 dark:text-slate-200 w-14 text-right">
                    {presentagesTonnage[1]}%
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
