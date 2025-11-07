'use client';

import {
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarSeparator,
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  FilePlus,
  Palette,
  ShieldCheck,
  Database,
  ToyBrick,
} from 'lucide-react';
import RegenerateSection from '@/components/dashboard/regenerate-section';

export default function SidebarContent() {
  return (
    <>
      <SidebarHeader>
        {/* Placeholder for project selector or user info */}
      </SidebarHeader>
      <SidebarGroup>
        <SidebarGroupLabel>Controls</SidebarGroupLabel>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Pages">
              <FilePlus />
              <span>Add/Remove Pages</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Theme">
              <Palette />
              <span>Modify Colors/Themes</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Auth">
              <ShieldCheck />
              <span>Add Login/Auth</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Database">
              <Database />
              <span>Connect API/Database</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarGroup>
      <SidebarSeparator />
      <SidebarGroup>
        <SidebarGroupLabel>AI Tools</SidebarGroupLabel>
        <SidebarMenu>
          <SidebarMenuItem>
            <RegenerateSection />
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarGroup>
    </>
  );
}
