'use client';
import { useNotices } from '@/shared/hooks/use-notices';
import { NoticeItem } from './notice-item';

/**
 * Messages brefs en bas de l'écran, montés une fois dans la coquille : une confirmation (« Autorisé · … »), ou
 * la notification qui remplace celle du bureau quand Bosco est devant toi. Trois au plus, annoncés aux lecteurs
 * d'écran ; au-dessus de la barre d'onglets sur le téléphone.
 */
export function Notices() {
  const notices = useNotices((state) => state.notices);
  return (
    <div
      role="status"
      aria-live="polite"
      className="toast toast-end toast-bottom z-30 max-md:inset-x-0 max-md:bottom-16"
    >
      <ul className="flex flex-col items-end gap-2">
        {notices.map((notice) => (
          <NoticeItem key={notice.id} notice={notice} />
        ))}
      </ul>
    </div>
  );
}
