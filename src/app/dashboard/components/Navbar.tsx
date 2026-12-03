import { SidebarTrigger } from "@/components/ui/sidebar";

export function Navbar() {
  return (
    <nav className="p-4">
      {/* Collapsible icon */}
      <SidebarTrigger />
    </nav>
  );
}
