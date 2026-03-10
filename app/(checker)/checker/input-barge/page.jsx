"use client";

import DriverCard from "@/components/checker/input/DriverCard";
import EntryModal from "@/components/checker/input/EntryModal";
import InputHeader from "@/components/checker/input/InputHeader";
import { useNetworkStatus } from "@/hooks/useNetworkStatus";
import { addDriver, getAllDrivers } from "@/lib/driverAction";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { db } from "@/lib/db";

export default function InputBarge() {
  const [drivers, setDrviers] = useState([]);
  const [entryTimes, setEntryTimes] = useState([]);
  const [driver, setDrvier] = useState("");
  const [codeUnit, setCodeUnit] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [selectDriver, setSelectDriver] = useState(null);
  const [currentTime, setCurrentTime] = useState("");
  const router = useRouter();
  const [config, setConfig] = useState([]);
  const [isSaving, setIsSaving] = useState(false);

  function openEntryModal(driver) {
    const now = new Date().toISOString();
    setCurrentTime(now);
    setSelectDriver(driver);
    setShowModal(true);
  }

  async function getConfig() {
    const config = await db.configC.get(1);
    if (!config?.dateActivity) {
      router.replace("/checker/config-barge");
      return;
    }

    setConfig(config);
  }

  async function handleEntryTime(dumpingPoint) {
    if (!selectDriver || isSaving) return;

    setIsSaving(true);

    try {
      await db.entryTime.add({
        driverId: selectDriver.id,
        dumping_point: dumpingPoint,
        entryTime: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        syncStatus: 0,
      });

      setShowModal(false);
      setSelectDriver(null);
      loadEntryTimes();
    } finally {
      setIsSaving(false);
    }
  }

  async function handleAddDriver() {
    if (!codeUnit) return;

    await addDriver({
      nameDriver: driver,
      unitCode: `DT-${codeUnit}`,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    });

    setDrvier("");
    setCodeUnit("");
    loadDrivers();
  }

  function closeModal() {
    setSelectDriver(null);
    setShowModal(false);
  }

  function formatTimeOnly(isoString) {
    const date = new Date(isoString);

    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");

    return `${hours}:${minutes}`;
  }

  async function loadEntryTimes() {
    const data = await db.entryTime.toArray();
    setEntryTimes(data);
  }

  const networkStatus = useNetworkStatus();

  async function loadDrivers() {
    const data = await getAllDrivers();
    setDrviers(data);
  }

  async function handleClearEntries() {
    const confirmClear = confirm("Yakin mau hapus semua data entry?");

    if (!confirmClear) return;

    await db.delete();
    alert("Data Entry time berhasil dihapus");
  }

  useEffect(() => {
    loadDrivers();
    loadEntryTimes();
    getConfig();
  }, []);

  return (
    <div className="w-full mx-outo min-h-screen mb-8 900 bg-linear-to-br dark:from-slate-950 dark:via-slate-800 dark:to-slate-950 dark:text-slate-100 from-slate-50 via-slate-300 to-slate-50 py-4 px-2">
      <InputHeader online={networkStatus} onClear={handleClearEntries} />
      <div className="w-full mx-auto dark:bg-slate-800/60 bg-slate-200/20 backdrop-blur-md p-3 md:p-6 rounded-2xl shadow-xl border dark:border-slate-700 border-slate-400 mb-8">
        <div className="grid md:grid-cols-3 gap-4">
          <input
            type="text"
            value={driver}
            onChange={(e) => setDrvier(e.target.value)}
            placeholder="Driver Name"
            className="dark:bg-slate-900 bg-slate-200 border dark:border-slate-700 border-slate-300 text-black dark:text-white p-2 md:p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="text"
            value={codeUnit}
            onChange={(e) => setCodeUnit(e.target.value)}
            placeholder="Unit Code"
            className="dark:bg-slate-900 bg-slate-200 border dark:border-slate-700 border-slate-300 text-black dark:text-white p-2 md:p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            className="bg-blue-600 hover:bg-blue-700 py-2 transition rounded-lg font-semibold shadow-md text-white"
            onClick={handleAddDriver}>
            + Tambah Driver
          </button>
        </div>
      </div>

      <div className="w-full mx-auto space-y-4">
        {drivers.map((item) => (
          <DriverCard
            key={item.id}
            driver={item}
            entryTimes={entryTimes}
            onAddEntry={openEntryModal}
            formatTime={formatTimeOnly}
          />
        ))}
      </div>

      {/* modal entry */}
      {selectDriver && (
        <EntryModal
          driver={selectDriver}
          time={currentTime}
          onCancel={closeModal}
          onConfirm={handleEntryTime}
          timeFormat={formatTimeOnly}
          config={config}
        />
      )}
    </div>
  );
}
