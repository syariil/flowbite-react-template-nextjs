"use client";

import { db } from "@/lib/db";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function DashBarge() {
  const [driver, setDriver] = useState([]);
  const [entryTime, setEntryTime] = useState([]);
  const [config, setConfig] = useState([]);
  const router = useRouter();

  async function getConfig() {
    const config = await db.configC.get(1);
    if (!config?.dateActivity) {
      router.replace("/checker/config-barge");
      return;
    }

    setConfig(config);
  }

  async function getEntryTime() {
    try {
      const data = await db.entryTime.toArray();
      setEntryTime(data);
    } catch (err) {
      console.error("Gagal ambil driver:", err);
    }
  }

  async function getDriver() {
    try {
      const data = await db.driver.toArray();
      setDriver(data);
    } catch (err) {
      console.error("Gagal ambil driver:", err);
    }
  }

  function getDateOnlyUTC(isoString) {
    return new Date(isoString).toISOString().slice(0, 10);
  }

  useEffect(() => {
    getDriver();
    getEntryTime();
    getConfig();
  }, []);


  const activityDate = config.dateActivity; // sudah YYYY-MM-DD

  const drivers = driver.filter((e) => {
    const driverCreated = getDateOnlyUTC(e.created_at);
    return driverCreated == activityDate;
  });

  const uniqueUnits = [...new Set(drivers.map((d) => d.unitCode))];
  const totalEntry = entryTime.filter((e) => {
    if (!config?.dateActivity) return false;

    const entryDate = getDateOnlyUTC(e.entryTime);

    return entryDate == activityDate;
  });

  const driverWithEntry = drivers.map((d) => {
    const total_entry = totalEntry.filter((e) => e.driverId === d.id).length;

    return {
      ...d,
      total_entry,
    };
  });

  return (
    <main className="min-h-screen bg-linear-to-br dark:from-slate-950 dark:via-slate-800 dark:to-slate-950 dark:text-slate-100 from-slate-50 via-slate-300 to-slate-50 text-black  pt-4 px-2">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-5 md:mb-10">
        <h1 className="text-2xl md:text-4xl font-bold tracking-tight">
          Barging Dashboard
        </h1>
      </div>

      {/* Summary Cards */}
      <div className="w-full md:max-w-7xl mx-auto flex justify-start gap-2 flex-row flex-wrap md:flex-col md:p-8 mb-10">
        {/* Running Units */}
        <div className="dark:bg-slate-900/70 bg-slate-200 border border-slate-300 dark:border-slate-600 flex p-2 flex-col md:p-6 rounded-2xl shadow-lg">
          <p className="text-slate-900 dark:text-slate-400 text-sm">
            Unit Running
          </p>
          <h2 className="text-md md:text-3xl font-semibold mt-2 dark:text-emerald-400 text-emerald-600">
            {uniqueUnits.length} Unit
          </h2>
        </div>

        {/* Dumping Point Active */}

        {/* Total Entry Today */}
        <div className="dark:bg-slate-900/70 bg-slate-200 border border-slate-300 dark:border-slate-600 p-2 md:p-6 rounded-2xl shadow-lg">
          <p className="text-slate-900 dark:text-slate-400 text-sm">
            Total Vessel Today
          </p>
          <h2 className="text-md md:text-3xl font-semibold mt-2">
            {entryTime.length || 0} vessel
          </h2>
        </div>
      </div>

      {/* Performance Section */}
      <div className="max-w-7xl mx-auto grid md:grid-rows-1 gap-6">
        {/* Driver Performance */}
        <div className="dark:bg-slate-900/70 bg-slate-200 border border-slate-300 dark:border-slate-600 p-3 md:p-6 rounded-2xl shadow-lg">
          <h3 className="text-lg font-semibold md:mb-6 mb-2">
            Driver Performance
          </h3>

          <div className="md:space-y-4 space-y-2 text-sm">
            {driverWithEntry.map((item) => {
              const percentage = Math.min(100, (item.total_entry / 25) * 100);
              return (
                <div key={item.id}>
                  <div className="flex justify-between mb-1">
                    <span>
                      {item.nameDriver} {item.unitCode}{" "}
                    </span>
                    <span>{item.total_entry} vessel</span>
                  </div>
                  <div className="w-full bg-slate-300 dark:bg-slate-800 rounded-full h-2">
                    <div
                      className="bg-blue-500 h-2 rounded-full"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </main>
  );
}
