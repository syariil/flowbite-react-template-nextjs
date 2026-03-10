export default function DriverCard({
  driver,
  entryTimes,
  onAddEntry,
  formatTime,
}) {
  const driverEntryTimes = entryTimes.filter(
    (entry) => entry.driverId === driver.id,
  );

  return (
    <div className="dark:bg-slate-800/70 bg-slate-200 border dark:border-slate-700 border-slate-300 rounded-2xl p-4 shadow-lg">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="font-semibold lext-lg uppercase">
            {driver.nameDriver}{" "}
            {driverEntryTimes.length > 0 && (
              <span className="text-md dark:text-emerald-400 text-emerald-600 lowercase">
                {driverEntryTimes.length} vessel
              </span>
            )}
          </h2>
          <p className="text-sm dark:text-gray-300 text-gray-700">
            {driver.unitCode}
          </p>
        </div>
        <button
          onClick={() => onAddEntry(driver)}
          className="px-3 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-sm text-white">
          + add Entry
        </button>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {entryTimes
          .filter((entrys) => entrys.driverId === driver.id)
          .map((entry) => {
            const isSynced = entry.syncStatus === 1;

            return (
              <span
                key={entry.id}
                className={`px-3 py-1 text-xs rounded-full border transition-all duration-200
        ${
          isSynced
            ? "bg-emerald-200 text-emerald-800 border-emerald-400 dark:bg-emerald-800/40 dark:text-emerald-300 dark:border-emerald-600"
            : "bg-amber-200 text-amber-800 border-amber-400 dark:bg-amber-800/40 dark:text-amber-300 dark:border-amber-600"
        }`}>
                {formatTime(entry.entryTime)}
              </span>
            );
          })}
      </div>
    </div>
  );
}
