import { SidebarTrigger } from "@/components/ui/sidebar";
import ThemeToggle from "./ThemeToggle";
import AvatarDropdown from "./AvatarDropdown";

export function Navbar() {
  return (
    <nav className="p-4 flex justify-between">
      {/* Collapsible icon */}
      <SidebarTrigger />
      <div className="flex gap-3">
        {/* Theme Toggle */}
        <ThemeToggle />
        {/* Avatar */}
        <AvatarDropdown />
      </div>
    </nav>
  );
}
