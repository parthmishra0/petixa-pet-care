/** Smaller copies of an Unsplash photo, so phones do not download the desktop size. Undefined for other hosts. */
export function unsplashSet(src: string, widths = [480, 800, 1200]) {
  let u: URL;
  try { u = new URL(src); } catch { return undefined; }
  if (u.hostname !== 'images.unsplash.com') return undefined;
  const w0 = Number(u.searchParams.get('w')), h0 = Number(u.searchParams.get('h'));
  return widths.map((w) => {
    u.searchParams.set('w', String(w));
    if (w0 && h0) u.searchParams.set('h', String(Math.round((h0 / w0) * w)));
    return `${u.href} ${w}w`;
  }).join(', ');
}
