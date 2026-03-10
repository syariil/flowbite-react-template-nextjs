"use client";

import { useEffect, useState } from "react";
import { db } from "@/lib/db";

export default function SyncProvider() {
  const syncToServer = async () => {
    if (!navigator.onLine) return;

    const configs = await db.configC.get(1);

    const unsynced = await db.entryTime.where("syncStatus").equals(0).toArray();

    if (unsynced.length === 0) return;

    const payload = await Promise.all(
      unsynced.map(async (entryTimes) => {
        const driver = await db.driver.get(entryTimes.driverId);

        return {
          dateActivity: configs?.dateActivity,
          nameChecker: configs?.nameChecker,
          shift: configs?.shift,
          entryTime: entryTimes.entryTime,
          dumpingPoint: entryTimes.dumping_point,
          nameDriver: driver?.nameDriver,
          unitCode: driver?.unitCode,
          confirmStatus: false,
        };
      }),
    );

    try {
      const res = await fetch("/api/barging", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await res.json();
      console.log("SERVER RESPONSE:", result);

      if (res.ok && result.success) {
        await db.entryTime.bulkUpdate(
          unsynced.map((item) => ({
            key: item.id,
            changes: { syncStatus: 1 },
          })),
        );
      }
    } catch (error) {
      console.log("sync gagal", error);
    }
  };

  useEffect(() => {
    console.log("SyncProvider mounted");

    const handleOnline = () => {
      console.log("Browser kembali online");
      syncToServer();
    };

    syncToServer();

    const interval = setInterval(syncToServer, 60 * 60 * 1000);

    window.addEventListener("online", handleOnline);

    return () => {
      clearInterval(interval);
      window.removeEventListener("online", handleOnline);
    };
  }, []);

  return null;
}
