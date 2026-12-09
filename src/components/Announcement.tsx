import { getSiteSettings } from '@/lib/theme';

export default async function Announcement() {
  const { general } = await getSiteSettings();
  if (!general.announcement_on || !general.announcement_text.trim()) return null;
  return (
    <div className="bg-brand px-4 py-2 text-center text-sm font-medium text-white" role="note">
      {general.announcement_text}
    </div>
  );
}
