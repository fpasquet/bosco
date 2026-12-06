'use client';
import { useQuery } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useIsPhone } from '@/shared/hooks/use-is-phone';
import { notificationsQuery } from '../../api/notifications';
import { useNotificationsDrawer } from '../../hooks/use-drawer';
import { NotificationBell } from './notification-bell';

/**
 * Cloche des notifications, dans la coquille : le nombre de non lues ; elle ouvre le tiroir sur ordinateur et
 * l'écran des notifications sur le téléphone.
 */
export function NotificationBellSlot() {
  const router = useRouter();
  const phone = useIsPhone();
  const setOpen = useNotificationsDrawer((state) => state.setOpen);
  const { data } = useQuery(notificationsQuery);
  return (
    <NotificationBell
      unread={data?.unread ?? 0}
      onClick={() => (phone ? router.push('/notifications') : setOpen(true))}
    />
  );
}
