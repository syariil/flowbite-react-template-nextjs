"use client";

import { useEffect, useState } from "react";
import { isOnline, listenNetworkChanges } from "@/lib/network";

export function useNetworkStatus() {
  const [online, setOnline] = useState(true);

  useEffect(() => {
    setOnline(isOnline());

    const cleanup = listenNetworkChanges(
      () => setOnline(true),
      () => setOnline(false),
    );

    return cleanup;
  }, []);

  return online;
}
