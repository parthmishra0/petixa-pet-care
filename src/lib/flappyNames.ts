/**
 * Names on the Flappy Billu score board. Players pick their own, so keep them short, plain and kind:
 * letters, numbers, spaces and . _ - only, no contact details, and no rude words in English or Hindi.
 */
const SHAPE = /^[A-Za-z0-9][A-Za-z0-9 ._-]{1,14}[A-Za-z0-9._-]$/;

// Checked anywhere inside the name, after spaces and symbols are taken out.
const ANYWHERE = [
  'fuck', 'fuk', 'fck', 'shit', 'bitch', 'biatch', 'cunt', 'pussy', 'whore', 'slut', 'nigg', 'faggot', 'porn', 'penis',
  'vagina', 'boobs', 'asshole', 'arsehole', 'bastard', 'motherf', 'dickhead', 'wanker', 'retard', 'hitler', 'nazi',
  'chutiy', 'chutia', 'choot', 'bhosad', 'bhosd', 'madarch', 'maderch', 'madarc', 'bhench', 'behench', 'benchod',
  'bhenchod', 'bahench', 'gaand', 'gandu', 'lauda', 'lavda', 'lawda', 'randi', 'haramkhor', 'harami', 'kamina',
  'jhaat', 'bsdk', 'betichod', 'tatti', 'lodu', 'chodu',
];
// Checked as whole words only, so that "grape" or "peacock" are fine.
const WORDS = ['ass', 'dick', 'cock', 'rape', 'fag', 'sex', 'xxx', 'chut', 'lund', 'loda', 'mc', 'bc', 'kill', 'isis', 'tit', 'tits'];

const LEET: Record<string, string> = { '0': 'o', '1': 'i', '3': 'e', '4': 'a', '5': 's', '7': 't', '8': 'b', '9': 'g', '@': 'a', '$': 's' };

function plain(s: string) {
  return s.toLowerCase().replace(/[0-9@$]/g, (c) => LEET[c] ?? c);
}

export type NameCheck = { ok: true; name: string } | { ok: false; why: string };

export function checkName(input: unknown): NameCheck {
  if (typeof input !== 'string') return { ok: false, why: 'Pick a name for the board.' };
  const name = input.normalize('NFKC').replace(/\s+/g, ' ').trim();
  if (name.length < 3 || name.length > 16) return { ok: false, why: 'Use 3 to 16 letters or numbers.' };
  if (!SHAPE.test(name)) return { ok: false, why: 'Use only letters, numbers, spaces, dots, dashes and underscores.' };
  if (/\d{5,}/.test(name) || /(https?|www)/i.test(name)) return { ok: false, why: 'Please leave out phone numbers and links.' };
  const words = plain(name).split(/[ ._-]+/).filter(Boolean);
  const joined = words.join('').replace(/(.)\1+/g, '$1');
  const joinedRaw = words.join('');
  if (ANYWHERE.some((w) => joined.includes(w) || joinedRaw.includes(w))) return { ok: false, why: 'That name is not allowed. Try another one.' };
  if (words.some((w) => WORDS.includes(w) || WORDS.includes(w.replace(/(.)\1+/g, '$1')))) return { ok: false, why: 'That name is not allowed. Try another one.' };
  return { ok: true, name };
}
