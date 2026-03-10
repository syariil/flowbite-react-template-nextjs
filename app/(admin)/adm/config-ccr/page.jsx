"use client";

import { FileText, Save } from "lucide-react";
import { useState, useEffect } from "react";

export default function ConfigCCR() {
  function getLocalDate() {
    const d = new Date();
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  const [dateActivity, setDateActivity] = useState(getLocalDate());
  const [shift, setShift] = useState("");
  const [tonnage, setTonnage] = useState("");
  const [planUnit, setPlanUnit] = useState("");
  const [planVessel, setPlanVessel] = useState("");
  const [planTonnage, setPlanTonnage] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  // load config
  const fetchData = async () => {
    try {
      const res = await fetch("/api/config-ccr");
      const result = await res.json();
      if (result.success) {
        const data = result.data;

        setDateActivity(data.dateActivity.split("T")[0]);
        setShift(data.shift || "");
        setTonnage(data.tonnage || "");
        setPlanUnit(data.planUnit || "");
        setPlanVessel(data.planVessel || "");
        setPlanTonnage(data.planTonnage || "");
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const formFields = [
    {
      label: "Date Activity",
      name: "dateActivity",
      type: "date",
    },
    {
      label: "Shift",
      name: "shift",
      type: "select",
      options: ["DAY", "NIGHT"],
    },
    {
      label: "Tonnage",
      name: "tonnage",
      type: "number",
    },
    {
      label: "Plan Unit Running",
      name: "planUnit",
      type: "number",
    },
    {
      label: "Target Vessel/Shift",
      name: "planVessel",
      type: "number",
    },
    {
      label: "Target Tonnage/shift",
      name: "planTonnage",
      type: "number",
    },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      dateActivity,
      shift,
      tonnage,
      planUnit,
      planVessel,
      planTonnage,
    };

    const res = await fetch("/api/config-ccr", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    setShowSuccess(true);
    const result = await res.json();
  };

  const inputClass = `px-4 py-3 rounded-xl 
            border border-slate-300 dark:border-slate-700
            bg-white dark:bg-slate-800
            text-slate-700 dark:text-white
            placeholder:text-slate-400
            focus:ring-2 focus:ring-indigo-500
            focus:border-indigo-500
            transition-all duration-200
            shadow-sm focus:shadow-md`;

  return (
    <div className="min-h-screen relative overflow-hidden  bg-gradient-to-r from-indigo-500/30 via-sky-500/30 to-emerald-500/30 shadow-2xl">
      <div className=" min-h-screen dark:bg-slate-950 backdrop-blur-xl p-8">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
            <FileText size={18} />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-slate-800 dark:text-white">
              Configuration CCR
            </h2>
          </div>
        </div>

        {/* Grid Form */}
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {formFields.map((field, index) => (
            <div key={index} className="flex flex-col gap-2">
              <label className="text-xs font-medium uppercase tracking-wider text-slate-400">
                {field.label}
              </label>

              {field.type === "select" ? (
                <select
                  className={inputClass}
                  name="shift"
                  value={shift}
                  onChange={(e) => setShift(e.target.value)}>
                  <option value="">Pilih Shift</option>
                  <option value="DAY">DAY</option>
                  <option value="NIGHT">NIGHT</option>
                </select>
              ) : (
                <input
                  type={field.type}
                  name={field.name}
                  value={
                    field.name === "dateActivity"
                      ? dateActivity
                      : field.name === "tonnage"
                        ? tonnage
                        : field.name === "planUnit"
                          ? planUnit
                          : field.name === "planVessel"
                            ? planVessel
                            : field.name === "planTonnage"
                              ? planTonnage
                              : ""
                  }
                  onChange={(e) => {
                    if (field.name === "dateActivity")
                      setDateActivity(e.target.value);
                    if (field.name === "tonnage") {
                      setTonnage(parseFloat(e.target.value));
                      step = "0.01";
                      min = "0";
                    }
                    if (field.name === "planUnit") setPlanUnit(e.target.value);
                    if (field.name === "planVessel")
                      setPlanVessel(e.target.value);
                    if (field.name === "planTonnage")
                      setPlanTonnage(e.target.value);
                  }}
                  placeholder={`Masukkan ${field.label}`}
                  className={inputClass}
                />
              )}
            </div>
          ))}

          <div className="md:col-span-2 mt-4 flex justify-end">
            <button
              type="submit"
              className="flex items-center gap-2 px-6 py-3 
      rounded-xl bg-indigo-600 text-white 
      font-medium text-sm
      hover:bg-indigo-700 
      active:scale-95
      transition-all duration-200 
      shadow-lg hover:shadow-xl">
              <Save size={16} />
              Submit Data
            </button>
          </div>
        </form>
      </div>
      {showSuccess && (
        <div
          className="fixed inset-0 bg-white/60 dark:bg-black/60 backdrop-blur-sm 
   flex items-center justify-center z-50">
          <div
            className="dark:bg-[#111827] bg-[#76829c] border border-slate-700 
    rounded-2xl p-8 w-96 shadow-2xl 
    animate-[fadeIn_.2s_ease-out]">
            <div className="flex flex-col items-center text-center gap-4">
              <div
                className="w-16 h-16 rounded-full 
        dark:bg-emerald-500/20 bg-white flex items-center 
        justify-center border border-emerald-500/40">
                <span className="text-2xl text-emerald-600 dark:text-emerald-400">
                  ✓
                </span>
              </div>

              <h2 className="text-xl dark:text-white text-slate-300 font-semibold">
                Konfigurasi Berhasil Disimpan
              </h2>

              <p className="text-sm dark:text-white text-slate-400">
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
    </div>
  );
}
