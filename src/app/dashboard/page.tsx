'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { SidebarProvider, Sidebar, SidebarInset } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Download, Rocket, Settings, Loader2 } from 'lucide-react';
import SidebarContent from '@/components/dashboard/sidebar-content';
import BuildLogs from '@/components/dashboard/build-logs';
import AppPreview from '@/components/dashboard/app-preview';
import { useUser } from '@/firebase';

export default function DashboardPage() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);

  if (isUserLoading || !user) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-4rem-1px)]">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-[calc(100vh-4rem-1px)]">
        <Sidebar collapsible="icon" className="border-r border-border/50">
          <SidebarContent />
        </Sidebar>
        <SidebarInset>
          <div className="flex flex-col h-full">
            <header className="flex items-center justify-between p-4 border-b border-border/50">
              <h1 className="text-xl font-headline font-semibold">My Awesome Project</h1>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm">
                  <Settings className="mr-2 h-4 w-4" />
                  Settings
                </Button>
                <Button variant="outline" size="sm">
                  <Download className="mr-2 h-4 w-4" />
                  Export ZIP
                </Button>
                <Button size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90">
                  <Rocket className="mr-2 h-4 w-4" />
                  Publish
                </Button>
              </div>
            </header>
            <div className="flex-grow grid md:grid-cols-3 gap-4 p-4 overflow-hidden">
              <div className="md:col-span-2 flex flex-col h-full bg-secondary rounded-lg border border-border/50">
                <div className="p-3 border-b border-border/50">
                  <h2 className="font-semibold text-foreground">App Preview</h2>
                </div>
                <div className="flex-grow p-4">
                  <AppPreview />
                </div>
              </div>
              <div className="flex flex-col h-full bg-secondary rounded-lg border border-border/50 overflow-hidden min-h-0">
                <div className="p-3 border-b border-border/50 flex-shrink-0">
                  <h2 className="font-semibold text-foreground">Live Build Logs</h2>
                </div>
                <div className="relative flex-grow">
                  <div className="absolute inset-0 p-4 overflow-y-auto">
                    <BuildLogs />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-secondary to-transparent pointer-events-none" />
                </div>
              </div>
            </div>
          </div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
