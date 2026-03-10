"use client";

import {
  Badge,
  Sidebar,
  SidebarCTA,
  SidebarItem,
  SidebarItemGroup,
  SidebarItems,
} from "flowbite-react";

import { LogOut, Gauge } from "lucide-react";

import { useRouter } from "next/navigation";

import {
  HiChartPie,
  HiLibrary,
  HiCog,
  HiBadgeCheck,
  HiOutlineFolder,
  HiShoppingBag,
  HiUser,
  HiViewBoards,
} from "react-icons/hi";
import { usePathname } from "next/navigation";

export function SidebarAdmin() {
  const pathname = usePathname();
  const router = useRouter();
  console.log(pathname === "/adm/config-ccr");

  const menuClass = `
    rounded-xl
    hover:bg-slate-100 dark:hover:bg-slate-800
    hover:text-slate-900 dark:hover:text-white
    transition
  `;

  const handleLogout = async () => {
    try {
      await fetch("/api/logout", {
        method: "POST",
      });

      router.push("/login");
      router.refresh();
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <aside className="w-64 h-screen sticky top-0">
      <Sidebar
        aria-label="Admin Sidebar"
        className="
          h-full
          bg-white dark:bg-slate-900
          border-r border-slate-200 dark:border-slate-800
        ">
        {/* BRAND */}
        <div className="px-6 py-6 border-b border-slate-200 dark:border-slate-800">
          <h1 className="text-lg font-semibold tracking-tight text-slate-800 dark:text-slate-100">
            CCR System
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Mining Dashboard
          </p>
        </div>

        <SidebarItems className="pt-6">
          <SidebarItemGroup className="space-y-2 px-3">
            <SidebarItem
              href="/adm"
              icon={Gauge}
              className={`${menuClass} ${pathname === "/adm" ? "bg-blue-700 dark:bg-blue-500 text-white" : "text-slate-700 dark:text-slate-300"}`}>
              Dashboard
            </SidebarItem>

            <SidebarItem
              href="/adm/config-ccr"
              icon={HiCog}
              className={`${menuClass} ${pathname === "/adm/config-ccr" ? "bg-blue-700 dark:bg-blue-500 text-white" : "text-slate-700 dark:text-slate-300"}`}>
              Config CCR
            </SidebarItem>

            <SidebarItem
              href="/adm/confirm-checker"
              icon={HiBadgeCheck}
              className={`${menuClass} ${pathname === "/adm/confirm-checker" ? "bg-blue-700 dark:bg-blue-500 text-white" : "text-slate-700 dark:text-slate-300"}`}>
              Confirm Checker
            </SidebarItem>

            <SidebarItem
              href="/adm/user-management"
              icon={HiUser}
              className={`${menuClass} ${pathname === "/adm/user-management" ? "bg-blue-700 dark:bg-blue-500 text-white" : "text-slate-700 dark:text-slate-300"}`}>
              User Management
            </SidebarItem>

            <SidebarItem
              href="/adm/data-barging"
              icon={HiOutlineFolder}
              className={`${menuClass} ${pathname === "/adm/data-barging" ? "bg-blue-700 dark:bg-blue-500 text-white" : "text-slate-700 dark:text-slate-300"}`}>
              Data Barging
            </SidebarItem>

            <SidebarItem
              href="#"
              icon={LogOut}
              onClick={handleLogout}
              className={menuClass}>
              Logout
            </SidebarItem>
          </SidebarItemGroup>
        </SidebarItems>

        {/* FOOTER PROFILE */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition">
            <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center text-white text-sm font-semibold">
              RM
            </div>
            <div>
              <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                Resky
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Administrator
              </p>
            </div>
          </div>
        </div>
      </Sidebar>
    </aside>
  );
}
