'use client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { type ReactNode, useState } from 'react';
import { UpdateBannerSlot } from '@/features/about/components/update-banner';
import { NotificationBellSlot } from '@/features/notifications/components/bell';
import { NotificationsLiveSlot } from '@/features/notifications/components/drawer';
import { ProjectActionsProvider } from '@/features/projects/components/actions';
import { ContainersDockSlot, ContainersSummarySlot } from '@/features/sandbox/components/containers';
import { SourcesStatusSlot } from '@/features/sessions/components/sidebar';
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
        containers={<ContainersSummarySlot />}
        dock={<ContainersDockSlot />}
        sidebar={<AppSidebar />}
        status={<SourcesStatusSlot />}
      >
        <ProjectActionsProvider>{children}</ProjectActionsProvider>
      </ShellSlotsProvider>
    </QueryClientProvider>
  );
}
