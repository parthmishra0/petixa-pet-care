// Downloads the public domain (CC0) pet sounds used by the Pet Squad game (/game)
// from Freesound into public/games/sounds/ during the build.
// It never fails the build: if a sound can't be fetched, the game uses its own
// code-made voice for that sound instead.
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

// key: [Freesound sound id, Freesound user id, title, author]  (all CC0 1.0)
const SOUNDS = {
  bS: [361544, 6512973, 'Small Dog Barking', 'Jofae'],
  bM: [630648, 7228277, 'single bark - small to medium dog', 'haulaway'],
  bM2: [372528, 3294528, 'Dog Shih Tzu Bark Single 05', 'Glitchedtones'],
  bM3: [699822, 15173053, 'Dog Bark', '8bitmyketison'],
  bL1: [420448, 2402876, 'Barking 3', 'Mrthenoronha'],
  bL2: [420449, 2402876, 'Barking 2', 'Mrthenoronha'],
  bL3: [420447, 2402876, 'Barking 4', 'Mrthenoronha'],
  whn: [118970, 1990695, 'Dog Whine 5', 'esperri'],
  whp: [350593, 6433555, 'Chihuahua Puppy Whine', 'AustinXYZ'],
  dyawn: [826022, 71257, 'Dog Yawning', 'qubodup'],
  pant: [841349, 71257, 'Dog Panting Loop 2', 'qubodup'],
  grl: [390851, 5956166, 'DogPlaySnarls03', 'nickyg11p'],
  snr: [560058, 12494634, 'pug roncando', 'Isaroru'],
  snf: [593133, 13371625, 'Dog Sniffing', '21100375'],
  mw1: [698633, 15151174, 'meow', 'suicdxsaturday'],
  mw2: [110011, 1537422, 'cat meow', 'tuberatanka'],
  pur: [757184, 10938187, 'Cat Purring', 'HenKonen'],
  tri: [850104, 18444603, 'Cat trills shortly', 'CatPhony'],
  crn: [691471, 14040168, 'dog eating', 'saha213131'],
  lap: [868577, 19204816, 'Dog drinking water', 'clarivi'],
  lck: [461564, 9677655, 'Dog licking', 'slv1'],
  roar: [869002, 843915, 'Lions Roaring 1', 'Filmscore'],
  grnt: [869003, 843915, 'Lions Roaring 2', 'Filmscore'],
  howlH: [664639, 12458758, 'Dog howling before a walk (2022-12-14 luca pre-walk)', 'ilmari_freesound'],
  howlD: [625499, 13366994, 'Animal Dog Hound Howl 01', 'abhisheky948'],
  howlS: [155322, 60285, 'Dog single howl', 'Jace'],
  huf: [827670, 71257, 'Dog Huffing', 'qubodup'],
  hss: [485952, 7932944, 'Cat Hissing', 'aunrea'],
  cyawn: [875658, 19444464, 'My cat waking up', 'TimmysDecals'],
  tgr: [263115, 672090, 'Tiger Roar', 'lauramellis'],
  tgr2: [811790, 2175308, 'Tiger roar female', 'eZZin'],
  clap: [493717, 8419061, 'HandClap14', 'bastianpusch'],
  splash: [842165, 13307919, 'Water Splash Free', 'AardsReal'],
  shake: [435368, 1738686, 'Dog shaking himself dry', 'giddster'],
  whoosh: [449996, 3217484, 'whoosh_short_mid', 'DJT4NN3R'],
  boing: [543641, 8472935, 'Funny Boing', 'se2001'],
  win: [878610, 19512113, 'Win Jingle', 'Qvantor'],
  star: [878616, 19512113, 'Item Get', 'Qvantor'],
  sparkle: [842513, 14031674, 'Triple Ping Notification Sound', 'PiesHelpfulOven'],
  lose: [626260, 6303715, 'You failed (game jingle)', 'Rolly-SFX'],
  whistle: [161662, 2219481, 'Coach Whistle', 'connersaw8'],
  crash: [639745, 12993943, 'Glass Hit', 'Ryanz-Official'],
  click: [546974, 12153167, 'UI_Click', 'finix473'],
  scratch: [104012, 179538, 'Wood_Scraping_Little', 'RutgerMuller'],
  beat: [689550, 14999894, 'Tabla (Long)', 'Shōtotsu'],
  bounce: [650982, 13791619, 'Bouncy Ball Bouncing', 'NathanaelBray'],
  pop: [676310, 14687392, 'water bubble effect', 'rubberduck9999'],
  scrub: [559696, 12494256, 'scrubbing the floor', 'juanpabloagredo'],
};

const dir = path.join(process.cwd(), 'public', 'games', 'sounds');
const isMp3 = (b) => b.length > 256 && ((b[0] === 0x49 && b[1] === 0x44 && b[2] === 0x33) || (b[0] === 0xff && (b[1] & 0xe0) === 0xe0));

async function getOne(key, [id, uid]) {
  const url = `https://cdn.freesound.org/previews/${Math.floor(id / 1000)}/${id}_${uid}-hq.mp3`;
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), 15000);
  try {
    const res = await fetch(url, { signal: ctl.signal });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length > 1_500_000 || !isMp3(buf)) throw new Error('not a small mp3');
    await writeFile(path.join(dir, key + '.mp3'), buf);
    return key;
  } finally {
    clearTimeout(timer);
  }
}

try {
  await mkdir(dir, { recursive: true });
  const results = await Promise.allSettled(Object.entries(SOUNDS).map(([k, v]) => getOne(k, v)));
  const ok = results.filter((r) => r.status === 'fulfilled').map((r) => r.value).sort();
  results.forEach((r, i) => { if (r.status === 'rejected') console.warn('game sound skipped:', Object.keys(SOUNDS)[i], String(r.reason && r.reason.message || r.reason)); });
  await writeFile(path.join(dir, 'list.json'), JSON.stringify(ok));
  const credits = Object.entries(SOUNDS).map(([k, [id, , title, who]]) => `${k}.mp3  "${title}" by ${who}  https://freesound.org/s/${id}/  CC0 1.0 (public domain)`).join('\n');
  await writeFile(path.join(dir, 'CREDITS.txt'), 'Pet sounds for the Petixa Pet Squad game. All are CC0 1.0 (public domain), from Freesound.\n\n' + credits + '\n');
  console.log(`game sounds: ${ok.length}/${Object.keys(SOUNDS).length} ready`);
} catch (e) {
  console.warn('game sounds: skipped,', e && e.message);
}
process.exit(0);
