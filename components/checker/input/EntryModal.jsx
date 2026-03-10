"use client";

import { useEffect, useState } from "react";

export default function EntryModal({
  driver,
  time,
  onCancel,
  onConfirm,
  timeFormat,
  config,
}) {
  const [dumpingPoint, setDumpingPoint] = useState("");

  const gate = Object.keys(config)
    .filter((key) => key.startsWith("gate"))
    .map((key) => config[key])
    .filter(Boolean);

  useEffect(() => {
    setDumpingPoint("");
  }, [driver]);

  function handleConfirm() {
    if (!dumpingPoint) return;
    onConfirm(dumpingPoint);
  }

  if (!driver) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-md">
      <div className="bg-slate-900 border border-slate-700 p-6 rounded-2xl w-96 shadow-2xl animate-[fadeIn_.2s_ease-out]">
        <h2 className="text-xl font-bold mb-4 text-white">Konfirmasi Entry</h2>

        <div className="space-y-4 text-sm text-gray-300">
          <div>
            Driver:{" "}
            <span className="text-white font-medium">{driver.nameDriver}</span>
          </div>

          <div>
            Unit: <span className="text-gray-200">{driver.unitCode}</span>
          </div>

          <div>
            Waktu: <span className="text-blue-400">{timeFormat(time)}</span>
          </div>

          {/* Dumping Point */}
          <div className="flex flex-col gap-2">
            <label className="text-gray-400">Dumping Point</label>

            <select
              value={dumpingPoint}
              onChange={(e) => setDumpingPoint(e.target.value)}
              disabled={gate.length === 0}
              className="appearance-none bg-slate-800 text-white border border-slate-700 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/60 disabled:opacity-50">
              <option value="">
                {gate.length === 0
                  ? "Gate belum dikonfigurasi"
                  : "Pilih Dumping Point"}
              </option>

              {gate.map((item, index) => (
                <option key={index} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Button */}
        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={onCancel}
            className="px-4 py-1 border border-slate-600 rounded-lg text-white hover:bg-slate-800 transition">
            Batal
          </button>

          <button
            onClick={handleConfirm}
            disabled={!dumpingPoint}
            className="px-4 py-1 bg-emerald-600 hover:bg-emerald-700 rounded-lg disabled:opacity-50 transition">
            Konfirmasi
          </button>
        </div>
      </div>
    </div>
  );
}
