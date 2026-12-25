/**
 * The New Year greeting above the header. It appears and disappears by date (India time), so nobody has to remember
 * to switch it off. To remove it for good, delete this file and its two lines in src/app/layout.tsx.
 */
const SHOW_FROM = Date.parse('2026-12-25T00:00:00+05:30');
const NEW_YEAR = Date.parse('2027-01-01T00:00:00+05:30');
const SHOW_UNTIL = Date.parse('2027-01-11T00:00:00+05:30');

export default function NewYear() {
  const now = Date.now();
  if (now < SHOW_FROM || now >= SHOW_UNTIL) return null;
  return (
    <p className="bg-accent px-4 py-2 text-center text-base font-semibold text-white">
      {now < NEW_YEAR ? 'Wishing you and your pets a happy 2027.' : 'Happy New Year to you and your pets.'}
    </p>
  );
}
