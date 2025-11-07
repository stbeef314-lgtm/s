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
  ChevronDown,
  Phone,
  Info,
  LogOut,
} from 'lucide-react';
import RegenerateSection from '@/components/dashboard/regenerate-section';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import ThemeSwitcher from './theme-switcher';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { Skeleton } from '../ui/skeleton';

export default function SidebarContent() {
  const { user, loading, logout } = useAuth();

  return (
    <>
      <SidebarHeader>
        <DropdownMenu>
          <DropdownMenuTrigger asChild className="w-full">
            <SidebarMenuButton
              className="w-full justify-between"
              size="lg"
              tooltip={{
                children: 'Select Project',
                side: 'right',
                align: 'start',
              }}
            >
              <div className="flex items-center gap-2">
                <Avatar className="size-6">
                  <AvatarFallback className="bg-primary/20 text-primary text-xs">AP</AvatarFallback>
                </Avatar>
                <span>Awesome Project</span>
              </div>
              <ChevronDown className="size-4" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-[var(--sidebar-width)] -translate-x-2">
            <DropdownMenuLabel>My Projects</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Awesome Project</DropdownMenuItem>
            <DropdownMenuItem>Another One</DropdownMenuItem>
            <DropdownMenuItem>And Another...</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarHeader>
      <SidebarGroup className="flex-grow">
        <SidebarGroupLabel>Controls</SidebarGroupLabel>
        <SidebarMenu>
          <SidebarMenuItem>
             <SidebarMenuButton tooltip="Dashboard" asChild>
                <Link href="/dashboard">
                    <LayoutDashboard />
                    <span>Dashboard</span>
                </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Pages">
              <FilePlus />
              <span>Add/Remove Pages</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <ThemeSwitcher />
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
           <SidebarMenuItem>
            <SidebarMenuButton tooltip="About Page" asChild>
                <Link href="/about">
                    <Info />
                    <span>About Page</span>
                </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
           <SidebarMenuItem>
            <SidebarMenuButton tooltip="Contact Page" asChild>
                <Link href="/contact">
                    <Phone />
                    <span>Contact Page</span>
                </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarGroup>
      
      <SidebarGroup>
        <SidebarGroupLabel>AI Tools</SidebarGroupLabel>
        <SidebarMenu>
          <SidebarMenuItem>
            <RegenerateSection />
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarGroup>

      <SidebarSeparator />

      <SidebarHeader>
        {loading ? (
          <div className="flex items-center gap-2 p-2">
            <Skeleton className="h-8 w-8 rounded-full" />
            <div className="flex flex-col gap-1">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-3 w-32" />
            </div>
          </div>
        ) : user ? (
          <DropdownMenu>
            <DropdownMenuTrigger asChild className="w-full">
              <SidebarMenuButton
                className="w-full justify-start"
                size="lg"
                tooltip={{
                  children: 'User Profile',
                  side: 'right',
                  align: 'start',
                }}
              >
                <div className="flex items-center gap-2">
                  <Avatar className="size-8">
                    <AvatarImage src={user.photoURL || `https://avatar.vercel.sh/${user.uid}.png`} alt={user.displayName || 'User'} />
                    <AvatarFallback>{user.displayName?.charAt(0) || user.email?.charAt(0) || 'U'}</AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col items-start truncate">
                    <span className="font-medium text-sm truncate">{user.displayName || 'User'}</span>
                    <span className="text-xs text-muted-foreground truncate">{user.email}</span>
                  </div>
                </div>
              </SidebarMenuButton>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-[var(--sidebar-width)] -translate-x-2">
              <DropdownMenuItem>Profile</DropdownMenuItem>
              <DropdownMenuItem>Billing</DropdownMenuItem>
              <DropdownMenuItem>Settings</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={logout}>
                <LogOut className="mr-2 h-4 w-4" />
                <span>Log out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild>
                <Link href="/login">
                  <span>Login</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        )}
      </SidebarHeader>
    </>
  );
}
