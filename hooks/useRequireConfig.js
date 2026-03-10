"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { db } from "@/lib/db";

export function useRequireConfig() {
  const router = useRouter();
  const [config, setConfig] = useState(null);
  const [loading, setLoading] = useState(true);

  async function checkConfig() {
    const result = await db.configC.get(1);

    if (!result?.dateActivity) {
      router.replace("/checker/config-barge");
      return;
    }

    setConfig(result);
    setLoading(false);
  }
  useEffect(() => {
    checkConfig();
  }, [router]);

  return { config, loading };
}
