import { cookies } from "next/headers";
import type { ReactNode } from "react";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import AppSidebar from "./components/AppSidebar";
import { Navbar } from "./components/Navbar";

export default async function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  const cookieStore = await cookies();
  const defaultOpen = cookieStore.get("sidebar_state")?.value !== "false";

  return (
    <SidebarProvider defaultOpen={defaultOpen} className="flex p-2">
      <AppSidebar />
      <SidebarInset className="bg-panel text-panel-foreground rounded-md">
        <Navbar />
        <main className="flex-1 py-0 px-4">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
