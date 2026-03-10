// app/(checker)/layout.jsx

import ClientCheckerLayout from "./ClientCheckerLayout";
import RegisterSW from "@/components/registerSW";
import SyncProvider from "../syncProvider";

export const metadata = {
  manifest: "/checker/manifest.json",
};

export default function CheckerLayout({ children }) {
  return (
    <ClientCheckerLayout>
      <SyncProvider />
      <RegisterSW />
      {children}
    </ClientCheckerLayout>
  );
}
