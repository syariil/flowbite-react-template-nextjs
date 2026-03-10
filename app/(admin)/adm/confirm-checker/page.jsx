"use client";

import { ChevronDown, ChevronRight, Ship, X } from "lucide-react";
import { useEffect, useState } from "react";
import { time_formated } from "@/utils/dateFormater";

export default function ConfirmChecker() {
  const [open, setOpen] = useState(null);
  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [confirming, setConfirming] = useState(null);

  const [showModal, setShowModal] = useState(false);
  const [selectedDriver, setSelectedDriver] = useState(null);
  const [unitLoading, setUnitLoading] = useState("");
  const [loadingPoint, setLoadingPoint] = useState("");
  const [dateActivity, setDateActivity] = useState("");
  const [shift, setShift] = useState("");
  const [tonnage, setTonnage] = useState("");

  async function configCCR() {
    try {
      const res = await fetch(`/api/config-ccr`);
      const result = await res.json();
      if (result.success) {
        const data = result.data;

        setDateActivity(data.dateActivity.split("T")[0]);
        setShift(data.shift);
        setTonnage(data.tonnage);
      }
    } catch (error) {
      console.log(error);
    }
  }

  const fetchData = async () => {
    try {
      const res = await fetch(
        `/api/barging?dateActivity=${dateActivity}&shift=${shift}`,
      );

      const result = await res.json();

      if (!result.success) return;

      const grouped = result.data.reduce((acc, item) => {
        const key = `${item.nameDriver}-${item.unitCode}`;

        if (!acc[key]) {
          acc[key] = {
            id: key,
            driverName: item.nameDriver,
            checkerName: item.nameChecker,
            dumpingPoint: item.dumpingPoint,
            unitCode: item.unitCode,
            times: [],
          };
        }

        acc[key].times.push(item.entryTime);
        return acc;
      }, {});

      setDrivers(Object.values(grouped));
    } catch (err) {
      console.log("fetch error", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    configCCR();
  }, []);

  useEffect(() => {
    if (!dateActivity || !shift) return;
    fetchData();
  }, [dateActivity, shift]);

  const totalVessel = drivers.reduce((acc, d) => acc + d.times.length, 0);

  const openConfirmModal = (driver) => {
    setSelectedDriver(driver);
    setShowModal(true);
  };

  const handleConfirmSingle = async () => {
    if (!selectedDriver) return;

    setConfirming(selectedDriver.id);

    try {
      const payload = {
        dateActivity,
        shift,
        mode: "single",
        driverName: selectedDriver.driverName,
        unitCode: selectedDriver.unitCode,
        unitLoading,
        loadingPoint: loadingPoint,
        tonnage: tonnage,
      };

      const res = await fetch("/api/barging/confirm", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await res.json();
      if (result.success) {
        fetchData();
        setShowModal(false);
      }
    } catch (err) {
      console.log("confirm error", err);
    } finally {
      setConfirming(null);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-slate-100 dark:bg-slate-950 text-black dark:text-white">
        Loading data...
      </div>
    );
  }

  return (
    <div className="min-h-screen relative overflow-hidden  bg-gradient-to-r from-indigo-500/30 via-sky-500/30 to-emerald-500/30 shadow-2xl">
      <div className="min-h-screen  dark:bg-slate-950 py-12 px-6">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* HEADER */}
          <div className="flex items-center gap-4 mb-8">
            <div className="p-3 rounded-2xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
              <Ship size={22} />
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-slate-800 dark:text-white">
                Confirm Checker
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {dateActivity} • Shift {shift}
              </p>
            </div>
          </div>

          {/* DRIVER LIST */}
          {drivers.map((driver) => {
            const isOpen = open === driver.id;

            return (
              <div
                key={driver.id}
                className="bg-slate-100 dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-300 dark:border-slate-800">
                <div
                  onClick={() => setOpen(isOpen ? null : driver.id)}
                  className="flex items-center justify-between px-8 py-6 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800/40">
                  <div>
                    <div className="text-lg font-semibold text-slate-800 dark:text-white">
                      {driver.driverName}
                    </div>
                    <div className="text-sm text-slate-500 dark:text-slate-400">
                      {driver.unitCode}
                    </div>
                  </div>
                  <div>
                    <div className="text-lg font-semibold text-slate-800 dark:text-white">
                      {driver.checkerName}
                    </div>
                    <div className="text-sm text-slate-500 dark:text-slate-400">
                      Checker
                    </div>
                  </div>
                  <div>
                    <div className="text-lg font-semibold text-slate-800 dark:text-white">
                      {driver.dumpingPoint}
                    </div>
                    <div className="text-sm text-slate-500 dark:text-slate-400">
                      Barge
                    </div>
                  </div>

                  <div className="flex items-center gap-6">
                    <div
                      className="px-4 py-1.5 rounded-full 
                    bg-slate-100 dark:bg-slate-800 
                    text-slate-800 dark:text-slate-200 
                    text-xs font-medium">
                      {driver.times.length} Vessel
                    </div>

                    {isOpen ? (
                      <ChevronDown size={20} />
                    ) : (
                      <ChevronRight size={20} />
                    )}

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        openConfirmModal(driver);
                      }}
                      className="px-4 py-2 rounded-xl 
                      bg-emerald-600 text-white font-semibold
                      hover:bg-emerald-700 transition">
                      Confirm
                    </button>
                  </div>
                </div>

                {/* TIMES */}
                {isOpen && (
                  <div className="bg-slate-200 rounded-b-3xl dark:bg-slate-950 px-8 py-6 rounded-t-2xl flex flex-wrap gap-3 justify-start items-center">
                    {driver.times.map((time, i) => (
                      <div
                        key={i}
                        className="px-4 py-2 rounded-xl 
                        bg-indigo-500/10 text-indigo-600 
                        dark:text-indigo-400 text-sm font-medium">
                        {time_formated(time)}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          {/* SUMMARY */}
          <div className="rounded-3xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 px-8 py-6 flex justify-between">
            <div>
              <div className="text-sm text-slate-500 dark:text-slate-400">
                Summary
              </div>
              <div className="text-lg font-semibold text-slate-800 dark:text-white">
                {drivers.length} Driver • {totalVessel} Vessel
              </div>
            </div>
          </div>
        </div>

        {/* ================= MODAL ================= */}
        {showModal && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
            <div
              className="w-full max-w-md rounded-3xl 
            bg-white dark:bg-slate-900 
            border border-slate-200 dark:border-slate-800 
            shadow-xl p-8 space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold text-slate-800 dark:text-white">
                  Confirm Driver
                </h3>
                <button onClick={() => setShowModal(false)}>
                  <X className="text-slate-500 hover:text-red-500" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-sm text-slate-500 dark:text-slate-400">
                    Unit Loading
                  </label>
                  <input
                    value={`${unitLoading}`}
                    onChange={(e) => setUnitLoading(e.target.value)}
                    className="w-full mt-1 px-4 py-3 rounded-xl 
                    bg-slate-100 dark:bg-slate-800 
                    border border-slate-300 dark:border-slate-700
                    text-black dark:text-white
                    focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="text-sm text-slate-500 dark:text-slate-400">
                    Loading Point
                  </label>
                  <input
                    value={`${loadingPoint}`}
                    onChange={(e) => setLoadingPoint(e.target.value)}
                    className="w-full mt-1 px-4 py-3 rounded-xl 
                    bg-slate-100 dark:bg-slate-800 
                    border border-slate-300 dark:border-slate-700
                    text-black dark:text-white
                    focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <button
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-xl 
                  bg-slate-200 dark:bg-slate-700 
                  text-slate-700 dark:text-slate-200">
                  Cancel
                </button>

                <button
                  disabled={confirming === selectedDriver?.id}
                  onClick={handleConfirmSingle}
                  className="px-5 py-2 rounded-xl 
                  bg-emerald-600 text-white font-semibold
                  hover:bg-emerald-700 transition disabled:opacity-50">
                  {confirming ? "Processing..." : "Confirm"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
