
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import * as React from 'react';

import {
  Activity,
  Briefcase,
  FileText,
  Handshake,
  LayoutGrid,
  LogOut,
  MoreHorizontal,
  Search,
  Settings,
  Users,
  UserCog,
  Bell,
  Package,
  Computer,
  FlaskConical,
  BookOpen,
  ChevronDown,
} from 'lucide-react';

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarInset,
  SidebarTrigger,
  useSidebar,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
} from '@/components/ui/sidebar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Logo } from '@/components/ui/logo';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/dashboard', icon: LayoutGrid, label: 'Dashboard' },
  { href: '/dashboard/students', icon: Users, label: 'Students' },
  { href: '/dashboard/sponsors', icon: Handshake, label: 'Sponsors' },
  { href: '/dashboard/activities', icon: Activity, label: 'Activities' },
  { href: '/dashboard/projects', icon: Briefcase, label: 'Projects' },
  { href: '/dashboard/users', icon: UserCog, label: 'Users' },
  { href: '/dashboard/reports', icon: FileText, label: 'Reports' },
  { href: '/dashboard/settings', icon: Settings, label: 'Settings' },
];

function AppSidebar() {
  const pathname = usePathname();
  const { open } = useSidebar();

  return (
    <Sidebar
      variant="sidebar"
      collapsible="icon"
      className="border-sidebar-border"
    >
      <SidebarHeader className="h-16 p-2">
        <Link
          href="/dashboard"
          className="flex items-center gap-2 overflow-hidden whitespace-nowrap px-2 font-headline text-lg font-bold text-sidebar-foreground"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Logo className="h-5 w-5" />
          </div>
          <span className="duration-200 group-data-[collapsible=icon]:-translate-x-24 group-data-[collapsible=icon]:opacity-0">
            Baraka MS
          </span>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href}>
                <SidebarMenuButton
                  isActive={pathname === item.href}
                  tooltip={{
                    children: item.label,
                    className: open ? 'hidden' : '',
                  }}
                >
                  <item.icon />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
          {/* Inventory Collapsible Menu */}
           <Collapsible asChild>
                <SidebarMenuItem>
                  <CollapsibleTrigger asChild>
                     <SidebarMenuButton
                      className="group/button justify-between"
                      tooltip={{
                        children: 'Inventory',
                        className: open ? 'hidden' : '',
                      }}
                     >
                        <div className="flex items-center gap-2">
                           <Package />
                           <span>Inventory</span>
                        </div>
                        <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200 group-data-[state=open]/button:rotate-180" />
                     </SidebarMenuButton>
                  </CollapsibleTrigger>
                  <CollapsibleContent asChild>
                    <SidebarMenuSub>
                        <SidebarMenuSubItem>
                            <Link href="/dashboard/inventory/computer-lab">
                                <SidebarMenuSubButton isActive={pathname === '/dashboard/inventory/computer-lab'}>
                                    <Computer />
                                    <span>Computer Lab</span>
                                </SidebarMenuSubButton>
                            </Link>
                        </SidebarMenuSubItem>
                        <SidebarMenuSubItem>
                            <Link href="/dashboard/inventory/science-lab">
                                <SidebarMenuSubButton isActive={pathname === '/dashboard/inventory/science-lab'}>
                                    <FlaskConical />
                                    <span>Science Lab</span>
                                </SidebarMenuSubButton>
                            </Link>
                        </SidebarMenuSubItem>
                        <SidebarMenuSubItem>
                            <Link href="/dashboard/inventory/library">
                                <SidebarMenuSubButton isActive={pathname === '/dashboard/inventory/library'}>
                                    <BookOpen />
                                    <span>Library</span>
                                </SidebarMenuSubButton>
                            </Link>
                        </SidebarMenuSubItem>
                    </SidebarMenuSub>
                  </CollapsibleContent>
                </SidebarMenuItem>
            </Collapsible>
            <SidebarMenuItem>
                 <Link href="/">
                    <SidebarMenuButton tooltip={{ children: "Log out", className: open ? "hidden" : ""}}>
                        <LogOut />
                        <span>Log out</span>
                    </SidebarMenuButton>
                 </Link>
            </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-4">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="h-auto w-full justify-start gap-3 p-2 text-left"
            >
              <Avatar className="h-8 w-8">
                <AvatarImage src="https://placehold.co/40x40" alt="Admin" data-ai-hint="person" />
                <AvatarFallback>AD</AvatarFallback>
              </Avatar>
              <div className="flex flex-col items-start overflow-hidden duration-200 group-data-[collapsible=icon]:w-0">
                <p className="font-medium">Admin User</p>
                <p className="text-xs text-muted-foreground">
                  admin@baraka.com
                </p>
              </div>
              <MoreHorizontal className="ml-auto opacity-50 duration-200 group-data-[collapsible=icon]:hidden" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent side="right" align="start" className="w-56">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Profile</DropdownMenuItem>
            <DropdownMenuItem>Billing</DropdownMenuItem>
            <DropdownMenuItem>Settings</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarFooter>
    </Sidebar>
  );
}

function AppHeader() {
  const pathname = usePathname();
  const pageTitle =
    navItems.find((item) => item.href === pathname)?.label || 'Dashboard';
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
      <SidebarTrigger className="md:hidden" />
      <h1 className="hidden text-xl font-semibold md:block">{pageTitle}</h1>
      <div className="relative ml-auto flex-1 md:grow-0">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search..."
          className="w-full rounded-lg bg-secondary pl-8 md:w-[200px] lg:w-[320px]"
        />
      </div>
      <Button variant="ghost" size="icon" className="rounded-full">
        <Bell className="h-5 w-5" />
        <span className="sr-only">Toggle notifications</span>
      </Button>
    </header>
  );
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <AppHeader />
        <main className="flex-1 overflow-auto p-4 md:p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
