import { Layout } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import SidebarNavigation from "./SidebarNavigation";

export default function AppSidebar() {
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem className="flex h-10 items-center gap-2 px-2 font-semibold tracking-wider group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0">
            <Layout className="size-6 shrink-0" />
            <span className="truncate group-data-[collapsible=icon]:hidden">
              Anime Inc
            </span>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarSeparator />
      <SidebarContent className="px-2 py-2">
        <SidebarNavigation />
      </SidebarContent>
      {/*<SidebarFooter className="group-data-[collapsible=icon]:hidden">
        Footer
      </SidebarFooter>*/}
    </Sidebar>
  );
}
