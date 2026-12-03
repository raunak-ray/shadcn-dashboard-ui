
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
    <SidebarProvider
      defaultOpen={defaultOpen}
      className="h-svh overflow-hidden p-2.5"
    >
      <AppSidebar />

      <SidebarInset className="h-full min-h-0 overflow-y-auto scroll-smooth scrollbar-gutter-stable rounded-md bg-panel text-panel-foreground">
        <div className="sticky top-0 z-50 bg-panel">
          <Navbar />
        </div>

        <main className="px-4 py-0">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
