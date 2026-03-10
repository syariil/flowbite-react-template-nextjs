import { SidebarAdmin } from "@/components/admin/sidebarAdmin";
// import NavbarAdmin from "@/components/admin/navbarAdmin";
import { NavbarAdmin } from "@/components/admin/navbarAdmin";

export default function AdminLayout({ children }) {
  return (
    <div className="flex flex-row">
      <SidebarAdmin />
      <div className="w-full flex justify-start flex-col">
        <NavbarAdmin />
        {children}
      </div>
    </div>
  );
}
