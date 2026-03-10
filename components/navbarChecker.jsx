"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { DarkThemeToggle } from "flowbite-react";
import { LogOut, Menu, X } from "lucide-react";

export default function NavbarChecker() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const menus = {
    barging: [
      {
        path: [
          "/checker/dashboard-barge",
          "/checker/input-barge",
          "/checker/config-barge",
        ],
      },
    ],
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/logout", { method: "POST" });

      router.replace("/login");
      router.refresh();
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <nav
      className="w-full h-16 flex items-center justify-between px-4 md:px-10
      bg-slate-50 dark:bg-slate-950 backdrop-blur-lg border-b border-slate-800
      sticky top-0 z-50">
      {/* TITLE */}
      <div className="text-lg md:text-xl font-semibold tracking-tight dark:text-white text-black uppercase">
        checker
      </div>

      {/* MENU DESKTOP */}
      <div className="hidden md:flex items-center gap-10">
        {menus.barging.map((menu, i) => (
          <div key={i} className="flex items-center gap-10">
            {menu.path.map((subPath) => (
              <Link
                key={subPath}
                href={subPath}
                className={`relative text-sm font-medium transition capitalize
                ${
                  pathname === subPath
                    ? "dark:text-white text-black font-extrabold"
                    : "dark:text-slate-400 text-slate-500 dark:hover:text-white hover:text-black"
                }`}>
                {subPath.replace("/checker/", "").replace("-barge", "")}

                {pathname === subPath && (
                  <span
                    className="absolute -bottom-2 left-0 w-full h-[2px]
                    bg-gradient-to-r dark:from-cyan-400 dark:to-blue-500
                    from-cyan-600 to-blue-700 rounded-full"
                  />
                )}
              </Link>
            ))}
          </div>
        ))}
      </div>

      {/* DESKTOP ACTION */}
      <div className="hidden md:flex items-center gap-4">
        <DarkThemeToggle />

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 text-sm font-medium
          text-red-500 hover:text-red-600 transition">
          <LogOut size={18} />
        </button>
      </div>

      {/* MOBILE HAMBURGER */}
      <button
        onClick={() => setOpen(!open)}
        className="md:hidden text-slate-700 dark:text-white">
        {open ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* MOBILE MENU */}
      {open && (
        <div
          className="absolute top-16 right-4 w-48
          bg-white dark:bg-slate-900
          border border-slate-200 dark:border-slate-800
          rounded-xl shadow-lg p-4 flex flex-col gap-4 md:hidden">
          {menus.barging[0].path.map((subPath) => (
            <Link
              key={subPath}
              href={subPath}
              onClick={() => setOpen(false)}
              className={`text-sm capitalize
              ${
                pathname === subPath
                  ? "font-bold text-blue-600"
                  : "text-slate-600 dark:text-slate-300"
              }`}>
              {subPath.replace("/checker/", "").replace("-barge", "")}
            </Link>
          ))}

          <div className="border-t border-slate-200 dark:border-slate-800 pt-3 flex items-center justify-between">
            <DarkThemeToggle />
            <button
              onClick={handleLogout}
              className="text-red-500 hover:text-red-600 flex flex-row gap-2 justify-center items-center">
              <LogOut size={18} /> Logout
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
