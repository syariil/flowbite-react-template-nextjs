"use client";

import { useState, useEffect } from "react";
import { time_formated, dateFormated } from "@/utils/dateFormater";

export default function ConfirmedDataPage() {
  const [search, setSearch] = useState("");
  const [shiftFilter, setShiftFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editData, setEditData] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [loading, setLoading] = useState(true);

  const [data, setData] = useState([]);

  const [page, setPage] = useState(1);
  const [limit] = useState(20);
  const [total, setTotal] = useState(0);

  const totalPage = Math.ceil(total / limit);

  function openEditModal(item) {
    setEditData(item);
    setShowModal(true);
  }

  async function updateData() {
    try {
      const res = await fetch(`/api/barging/${editData.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(editData),
      });

      const result = await res.json();

      if (result.success) {
        setShowModal(false);
        fetchBarging(); // refresh table
      }
    } catch (error) {
      console.log(error);
    }
  }

  async function fetchBarging() {
    try {
      setLoading(true);

      const res = await fetch(`/api/barging?page=${page}&limit=${limit}`);

      const result = await res.json();

      if (result.success) {
        setData(result.data);
        setTotal(result.total);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  async function deleteData() {
    try {
      setDeleteLoading(true);

      await fetch(`/api/barging/${deleteId}`, {
        method: "DELETE",
      });

      // Optimistic update
      setData((prev) => prev.filter((item) => item.id !== deleteId));

      setDeleteId(null);
    } catch (error) {
      console.log(error);
    } finally {
      setDeleteLoading(false);
    }
  }

  useEffect(() => {
    fetchBarging();
  }, [page]);

  return (
    <div className="min-h-screen relative overflow-hidden  bg-gradient-to-r from-indigo-500/30 via-sky-500/30 to-emerald-500/30 shadow-2xl">
      <div className="min-h-screen p-6 space-y-8  dark:bg-slate-950">
        <div className=" mx-auto space-y-6">
          {/* HEADER */}
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-black dark:text-white">
                Barging
              </h1>
            </div>

            <button className="px-4 py-2 rounded-xl text-sm font-medium bg-blue-600 hover:bg-blue-500 text-white transition">
              Export
            </button>
          </div>

          {/* FILTER SECTION */}
          <div className="flex flex-col md:flex-row justify-between gap-4">
            <input
              type="text"
              placeholder="Search driver..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700
            bg-white dark:bg-slate-800
            text-slate-700 dark:text-white
            focus:ring-2 focus:ring-emerald-500 
            focus:border-emerald-500
            transition-all duration-200 shadow-sm w-full md:w-1/3"
            />

            <select
              value={shiftFilter}
              onChange={(e) => setShiftFilter(e.target.value)}
              className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700
            bg-white dark:bg-slate-800
            text-slate-700 dark:text-white
            focus:ring-2 focus:ring-emerald-500 
            focus:border-emerald-500
            transition-all duration-200 shadow-sm w-full md:w-1/3">
              <option value="All">All Shift</option>
              <option value="DAY">Day</option>
              <option value="NIGHT">Night</option>
            </select>
          </div>

          {/* TABLE */}
          <div className="bg-white dark:bg-slate-800 border border-white dark:border-slate-800 p-6 shadow-md rounded-2xl overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-white dark:border-slate-950 ">
                <tr className="text-foreground/70 uppercase text-xs tracking-wider text-black dark:text-white">
                  <th className="px-6 py-2 text-left">No</th>
                  <th className="px-6 py-2 text-left">Date Aktivity</th>
                  <th className="px-6 py-2 text-left">Shift</th>
                  <th className="px-6 py-2 text-left">Entry Time</th>
                  <th className="px-6 py-2 text-left">Driver</th>
                  <th className="px-6 py-2 text-left">Unit Code</th>
                  <th className="px-6 py-2 text-left">Unit Loading</th>
                  <th className="px-6 py-2 text-left">Loading Point</th>
                  <th className="px-6 py-2 text-left">Dumping Point</th>
                  <th className="px-6 py-2 text-right">Action</th>
                </tr>
              </thead>

              <tbody>
                {loading
                  ? [...Array(10)].map((_, i) => (
                      <tr key={i} className="animate-pulse">
                        <td colSpan="9" className="px-6 py-3">
                          <div className="h-3 bg-slate-300 dark:bg-slate-700 rounded"></div>
                        </td>
                      </tr>
                    ))
                  : data.map((item, index) => (
                      <tr
                        key={item.id}
                        className="border-b text-black dark:text-white hover:bg-slate-100 dark:hover:bg-slate-700 transition">
                        <td className="px-6 py-2">
                          {(page - 1) * limit + index + 1}
                        </td>
                        <td className="px-6 py-2">
                          {dateFormated(item.dateActivity)}
                        </td>

                        <td className="px-6 py-2">{item.shift}</td>

                        <td className="px-6 py-2">
                          {time_formated(item.entryTime)}
                        </td>

                        <td className="px-6 py-2 font-medium">
                          {item.nameDriver}
                        </td>

                        <td className="px-6 py-2">{item.unitCode}</td>

                        <td className="px-6 py-2">{item.unitLoading}</td>

                        <td className="px-6 py-2">{item.loadingPoint}</td>
                        <td className="px-6 py-2">{item.dumpingPoint}</td>

                        <td className="px-6 py-2 text-right flex gap-2 justify-end">
                          <button
                            onClick={() => openEditModal(item)}
                            className="px-3 py-1 text-xs bg-yellow-500 text-white rounded">
                            Edit
                          </button>

                          <button
                            onClick={() => setDeleteId(item.id)}
                            className="px-3 py-1 text-xs bg-red-600 text-white rounded">
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
              </tbody>
            </table>

            {/* PAGINATION */}
            <div className="flex justify-between items-center mt-4">
              <button
                onClick={() => setPage((p) => Math.max(p - 1, 1))}
                disabled={page === 1}
                className="px-3 py-1 bg-slate-700 disabled:opacity-40 text-white rounded">
                Prev
              </button>

              <span className="text-black dark:text-white">
                Page {page} / {totalPage}
              </span>

              <button
                onClick={() => setPage((p) => Math.min(p + 1, totalPage))}
                disabled={page === totalPage}
                className="px-3 py-1 bg-slate-700 disabled:opacity-40 text-white rounded">
                Next
              </button>
            </div>
          </div>
        </div>

        {showModal && (
          <div className="fixed inset-0 flex items-center justify-center   bg-white/50 dark:bg-black/50 z-50">
            <div className="bg-white dark:bg-slate-900 rounded-xl p-6 w-full max-w-4xl space-y-4">
              <h2 className="text-lg font-bold text-black dark:text-white">
                Edit Barging Data
              </h2>
              <div className="grid md:grid-cols-2 gap-2">
                <div className="flex flex-col gap-2 justify-start">
                  <label className="text-black dark:text-white">Driver</label>
                  <input
                    type="text"
                    value={editData.nameDriver}
                    onChange={(e) =>
                      setEditData({ ...editData, nameDriver: e.target.value })
                    }
                    className="w-full border p-2 rounded bg-white dark:bg-black text-black dark:text-white"
                    placeholder="Driver"
                  />
                </div>
                <div className="flex flex-col gap-2 justify-start">
                  <label className="text-black dark:text-white">
                    Unit Code
                  </label>
                  <input
                    type="text"
                    value={editData.unitCode}
                    onChange={(e) =>
                      setEditData({ ...editData, unitCode: e.target.value })
                    }
                    className="w-full border p-2 rounded bg-white dark:bg-black text-black dark:text-white"
                    placeholder="Driver"
                  />
                </div>
                <div className="flex flex-col gap-2 justify-start">
                  <label className="text-black dark:text-white">
                    Time Entry
                  </label>
                  <input
                    type="time"
                    value={editData.entryTime}
                    onChange={(e) =>
                      setEditData({ ...editData, entryTime: e.target.value })
                    }
                    className="w-full border p-2 rounded bg-white dark:bg-black text-black dark:text-white"
                    placeholder="Driver"
                  />
                </div>
                <div className="flex flex-col gap-2 justify-start">
                  <label className="text-black dark:text-white">
                    Date Activity
                  </label>
                  <input
                    type="date"
                    value={editData.dateActivity?.split("T")[0]}
                    onChange={(e) =>
                      setEditData({ ...editData, dateActivity: e.target.value })
                    }
                    className="w-full border p-2 rounded bg-white dark:bg-black text-black dark:text-white"
                    placeholder="Driver"
                  />
                </div>
                <div className="flex flex-col gap-2 justify-start">
                  <label className="text-black dark:text-white">
                    Loading Point
                  </label>
                  <input
                    type="text"
                    value={editData.loadingPoint}
                    onChange={(e) =>
                      setEditData({ ...editData, loadingPoint: e.target.value })
                    }
                    className="w-full border p-2 rounded bg-white dark:bg-black text-black dark:text-white"
                    placeholder="Driver"
                  />
                </div>
                <div className="flex flex-col gap-2 justify-start">
                  <label className="text-black dark:text-white">
                    Unit Loading
                  </label>
                  <input
                    type="text"
                    value={editData.unitLoading}
                    onChange={(e) =>
                      setEditData({ ...editData, unitLoading: e.target.value })
                    }
                    className="w-full border p-2 rounded bg-white dark:bg-black text-black dark:text-white"
                    placeholder="Driver"
                  />
                </div>
                <div className="flex flex-col gap-2 justify-start">
                  <label className="text-black dark:text-white">Tonage</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={editData.tonnage || ""}
                    onChange={(e) =>
                      setEditData({
                        ...editData,
                        tonnage: parseFloat(e.target.value) || 0,
                      })
                    }
                    className="w-full border p-2 rounded bg-white dark:bg-black text-black dark:text-white"
                    placeholder="Tonnage"
                  />
                </div>
                <div className="flex flex-col gap-2 justify-start">
                  <label className="text-black dark:text-white">Shift</label>
                  <input
                    type="text"
                    value={editData.shift}
                    onChange={(e) =>
                      setEditData({ ...editData, shift: e.target.value })
                    }
                    className="w-full border p-2 rounded bg-white dark:bg-black text-black dark:text-white"
                    placeholder="Driver"
                  />
                </div>
                <div className="flex flex-col gap-2 justify-start">
                  <label className="text-black dark:text-white">
                    Dumping Point
                  </label>
                  <input
                    type="text"
                    value={editData.dumpingPoint}
                    onChange={(e) =>
                      setEditData({ ...editData, dumpingPoint: e.target.value })
                    }
                    className="w-full border p-2 rounded bg-white dark:bg-black text-black dark:text-white"
                    placeholder="Driver"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-red-600 text-white rounded">
                  Cancel
                </button>

                <button
                  onClick={updateData}
                  className="px-4 py-2 bg-blue-600 text-white rounded">
                  Save
                </button>
              </div>
            </div>
          </div>
        )}

        {/* delete modal */}
        {deleteId && (
          <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
            <div className="bg-white dark:bg-slate-900 rounded-xl p-6 w-full max-w-sm space-y-4 shadow-xl">
              <h2 className="text-lg font-semibold text-black dark:text-white">
                Delete Data
              </h2>

              <p className="text-sm text-slate-600 dark:text-slate-400">
                Data barging ini akan dihapus permanen.
              </p>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  onClick={() => setDeleteId(null)}
                  disabled={deleteLoading}
                  className="px-4 py-2 rounded bg-slate-300 dark:bg-slate-700 text-black dark:text-white">
                  Cancel
                </button>

                <button
                  onClick={deleteData}
                  disabled={deleteLoading}
                  className="px-4 py-2 rounded bg-red-600 text-white">
                  {deleteLoading ? "Deleting..." : "Delete"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
