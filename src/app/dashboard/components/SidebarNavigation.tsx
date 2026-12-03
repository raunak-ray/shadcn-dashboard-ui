"use client";

import { File, Home, LineChart, Settings, Users } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

const LINKS = [
  { label: "Dashboard", icon: Home, href: "/dashboard" },
  { label: "Users", icon: Users, href: "/dashboard/users" },
  { label: "Analytics", icon: LineChart, href: "/dashboard/analytics" },
  { label: "Reports", icon: File, href: "/dashboard/reports" },
  { label: "Settings", icon: Settings, href: "/dashboard/settings" },
];

export default function SidebarNavigation() {
  const pathname = usePathname();

  return (
    <SidebarMenu className="gap-1">
      {LINKS.map((link) => {
        const Icon = link.icon;
        return (
          <SidebarMenuItem key={link.href}>
            <SidebarMenuButton
              asChild
              className="h-12"
              isActive={pathname === link.href}
              tooltip={link.label}
            >
              <Link href={link.href}>
                <Icon />
                <span>{link.label}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        );
      })}
    </SidebarMenu>
  );
}
