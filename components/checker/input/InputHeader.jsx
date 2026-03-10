export default function InputHeader({ online, onClear }) {
  return (
    <div className="max-w-5xl mx-auto mb-8">
      <h1 className="text-4xl font-bold tracking-tight">Input Barging</h1>
      <p className="text-slate-400 mt-2">
        Tambah driver dan catat waktu entry dengan mudah.
      </p>

      <div className="flex items-center gap-4 mt-4">
        <span
          className={`px-4 py-1 rounded-full text-sm font-medium transition ${
            online
              ? "bg-emerald-500/20 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 border border-emerald-500"
              : "bg-red-500/20  text-red-600 dark:text-red-400 border border-red-500"
          }`}>
          {online ? "🟢 Online Mode" : "🔴 Offline Mode"}
        </span>

        <button
          onClick={onClear}
          className="px-4 py-1 bg-red-600 hover:bg-red-700 text-white  transition rounded-lg">
          Clear Data
        </button>
      </div>
    </div>
  );
}
