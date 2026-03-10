"use client";

import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import NavbarChecker from "@/components/navbarChecker";

export default function ClientCheckerLayout({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const [role, setRole] = useState(null);

  // Optional auth logic
  /*
  useEffect(() => {
    const storeRole = localStorage.getItem("role");

    if (!storeRole) {
      router.push("/login");
    } else {
      setRole(storeRole);
    }
  }, []);
  */

  return (
    <div className="min-h-screen">
      <NavbarChecker />
      <main>{children}</main>
    </div>
  );
}
