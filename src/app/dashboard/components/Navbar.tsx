import { SidebarTrigger } from "@/components/ui/sidebar";
import AvatarDropdown from "./AvatarDropdown";
import PaletteSwitcher from "./PaletteSwitcher";
import ThemeToggle from "./ThemeToggle";

export function Navbar() {
  return (
    <nav className="p-4 flex justify-between">
      {/* Collapsible icon */}
      <SidebarTrigger />
      <div className="flex gap-3">
        {/* Color Palette */}
        <PaletteSwitcher />
        {/* Theme Toggle */}
        <ThemeToggle />
        {/* Avatar */}
        <AvatarDropdown />
      </div>
    </nav>
  );
}
