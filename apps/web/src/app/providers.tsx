'use client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { type ReactNode, useState } from 'react';
import { UpdateBannerSlot } from '@/features/about/components/update-banner';
import { NotificationBellSlot } from '@/features/notifications/components/bell';
import { NotificationsLiveSlot } from '@/features/notifications/components/drawer';
import { ProjectActionsProvider } from '@/features/projects/components/project-actions';
import { ContainersDock } from '@/features/sandbox/components/containers-dock';
import { ContainersSummary } from '@/features/sandbox/components/containers-summary';
import { SourcesStatus } from '@/features/sessions/components/sidebar-status';
import { ShellSlotsProvider } from '@/shared/layouts/app-shell';
import { AppSidebar } from './app-sidebar';

export function Providers({ children }: { children: ReactNode }) {
  const [client] = useState(() => new QueryClient());
  return (
    <QueryClientProvider client={client}>
      <NotificationsLiveSlot />
      <ShellSlotsProvider
        banner={<UpdateBannerSlot />}
        bell={<NotificationBellSlot />}
        containers={<ContainersSummary />}
        dock={<ContainersDock />}
        sidebar={<AppSidebar />}
        status={<SourcesStatus />}
      >
        <ProjectActionsProvider>{children}</ProjectActionsProvider>
      </ShellSlotsProvider>
    </QueryClientProvider>
  );
}
