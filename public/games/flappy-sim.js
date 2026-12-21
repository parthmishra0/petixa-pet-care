/*
 * Flappy Billu: the rules of the game in one place.
 * The game at /game (public/games/pet-squad.html) plays this file, and /api/flappy runs the same file again on the
 * server to replay every run from its taps, so the score board only shows scores that really happened.
 * Keep the maths to + - * / with Math.abs, floor, min, max and imul: those give the same answer in every browser
 * and in Node, so a replay always matches the game. Change the numbers here and both sides change together.
 */
(function (root) {
  'use strict';
  var C = {
    TPS: 120,          // game steps per second
    DT: 1 / 120,
    W: 640,            // the world is always 640 x 1000, on every screen, so every player gets the same game
    H: 1000,
    GROUND: 905,       // top of the rooftop strip
    CAT_X: 190,
    CAT_R: 27,         // hit circle, a little smaller than the drawn cat so near misses feel fair
    GRAV: 2700,
    FLAP: -840,
    MAXV: 1250,
    POST_W: 112,
    FIRST_X: 680,      // where the first post appears (about two seconds away)
    MAX_TICKS: 120 * 60 * 30 // a run can last 30 minutes at most
  };

  function rng(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // How hard it gets. n is how many posts have appeared, s is how many posts the player has passed.
  function speed(s) { return Math.min(330, 225 + s * 2.5); }               // world units per second
  function gap(n) { return Math.max(232, 340 - n * 2.7); }                // room between the top and bottom post
  function spacing(n) { return Math.max(300, 430 - n * 3); }              // distance between posts
  function movingChance(n) { return n < 15 ? 0 : Math.min(0.8, 0.3 + (n - 15) * 0.02); }
  function amplitude(n) { return Math.min(85, 30 + (n - 15) * 2.5); }            // how far a moving post slides up and down
  function period(n) { return Math.max(300, 420 - (n - 15) * 4); }         // steps for one full slide (lower is faster)

  // Score: +1 for each post passed, +1 for each fish treat, +1 more for a perfect pass through the middle of a gap.
  function create(seed) {
    return { t: 0, y: 430, vy: 0, posts: [], items: [], n: 0, pass: 0, score: 0, fish: 0, perfect: 0, shield: 0, inv: 0, slow: 0,
      dead: false, deadBy: '', r: rng(seed), lastY: 460, lastAmp: 0, ev: null };
  }
  function ev(s, k, x, y) { if (s.ev) s.ev.push({ k: k, x: x, y: y }); }

  function spawn(s, x) {
    var n = s.n, g = gap(n), amp = 0, per = 0, ph = 0;
    if (s.r() < movingChance(n)) {
      amp = amplitude(n);
      per = period(n);
      ph = Math.floor(s.r() * per);
    }
    var lo = 70 + g / 2 + amp, hi = C.GROUND - 70 - g / 2 - amp;
    var y = lo + s.r() * (hi - lo);
    // keep the climb or drop from one post to the next within reach, counting how far both posts can slide
    var reach = Math.max(110, 290 - amp - s.lastAmp);
    if (y > s.lastY + reach) y = s.lastY + reach;
    if (y < s.lastY - reach) y = s.lastY - reach;
    s.posts.push({ x: x, y0: y, g: g, amp: amp, per: per, ph: ph, n: n, passed: false });
    // between the last post and this one: a fish treat, a power-up every 9 posts, and from post 20 sometimes a crow
    if (n >= 1) {
      var mx = x - spacing(n) / 2, my = (s.lastY + y) / 2;
      if (n >= 5 && n % 9 === 5) {
        s.items.push({ k: s.r() < 0.5 ? 'shield' : 'slow', x: mx, y: Math.max(90, Math.min(C.GROUND - 90, my)) });
      } else if (s.r() < 0.6) {
        var fy = my + (s.r() - 0.5) * 140;
        s.items.push({ k: 'fish', x: mx, y: Math.max(90, Math.min(C.GROUND - 90, fy)) });
      }
      if (n >= 20 && s.r() < Math.min(0.4, 0.12 + (n - 20) * 0.012)) {
        var side = s.r() < 0.5 ? -1 : 1, off = 70 + s.r() * 40;
        s.items.push({ k: 'crow', x: x + spacing(n) * 0.55, y: Math.max(80, Math.min(C.GROUND - 80, y + side * off)) });
      }
    }
    s.lastY = y;
    s.lastAmp = amp;
    s.n = n + 1;
  }

  // Centre of a post's gap at step t (moving posts slide in a straight line and turn round, no curves).
  function gapY(p, t) {
    if (!p.amp) return p.y0;
    var q = ((t + p.ph) % p.per) / p.per;
    return p.y0 + p.amp * (4 * Math.abs(q - 0.5) - 1);
  }

  function hitRect(cx, cy, r, x0, y0, x1, y1) {
    var nx = cx < x0 ? x0 : cx > x1 ? x1 : cx;
    var ny = cy < y0 ? y0 : cy > y1 ? y1 : cy;
    var dx = cx - nx, dy = cy - ny;
    return dx * dx + dy * dy < r * r;
  }

  // A crash with a shield on: the shield pops and Billu is safe for a moment.
  function bump(s, by) {
    if (s.inv > 0) return false;
    if (s.shield > 0) { s.shield = 0; s.inv = 90; ev(s, 'pop', C.CAT_X, s.y); return false; }
    s.dead = true; s.deadBy = by; return true;
  }
  function near(ax, ay, bx, by, r) { var dx = ax - bx, dy = ay - by; return dx * dx + dy * dy < r * r; }

  // One step of the game. flap is true on the step a tap lands.
  function step(s, flap) {
    if (s.dead) return;
    if (flap) s.vy = C.FLAP;
    s.vy = Math.min(C.MAXV, s.vy + C.GRAV * C.DT);
    s.y += s.vy * C.DT;
    if (s.y < C.CAT_R) { s.y = C.CAT_R; if (s.vy < 0) s.vy = 0; }
    if (s.inv > 0) s.inv--;
    if (s.slow > 0) s.slow--;

    var mv = speed(s.pass) * (s.slow > 0 ? 0.6 : 1) * C.DT, i, p, it;
    for (i = 0; i < s.posts.length; i++) s.posts[i].x -= mv;
    for (i = 0; i < s.items.length; i++) { it = s.items[i]; it.x -= it.k === 'crow' ? mv + 140 * C.DT : mv; }
    var last = s.posts.length ? s.posts[s.posts.length - 1] : null;
    if (!last) spawn(s, C.FIRST_X);
    else if (last.x + spacing(s.n) <= C.FIRST_X) spawn(s, last.x + spacing(s.n));
    while (s.posts.length && s.posts[0].x + C.POST_W < -40) s.posts.shift();
    for (i = s.items.length - 1; i >= 0; i--) {
      it = s.items[i];
      if (it.x < -80) { s.items.splice(i, 1); continue; }
      if (it.k === 'crow') { if (near(C.CAT_X, s.y, it.x, it.y, C.CAT_R + 18) && s.inv === 0) { s.items.splice(i, 1); if (bump(s, 'crow')) break; } continue; }
      if (!near(C.CAT_X, s.y, it.x, it.y, C.CAT_R + (it.k === 'fish' ? 20 : 26))) continue;
      s.items.splice(i, 1);
      if (it.k === 'fish') { s.score++; s.fish++; ev(s, 'fish', it.x, it.y); }
      else if (it.k === 'shield') { if (s.shield) s.score++; s.shield = 1; ev(s, 'shield', it.x, it.y); }
      else { s.slow = 480; ev(s, 'slow', it.x, it.y); }
    }
    if (s.dead) { s.t++; return; }

    var half = C.POST_W / 2;
    for (i = 0; i < s.posts.length; i++) {
      p = s.posts[i];
      if (!p.passed && p.x + half < C.CAT_X) {
        p.passed = true; s.pass++; s.score++;
        var py = gapY(p, s.t);
        if (s.y > py - 24 && s.y < py + 24) { s.score++; s.perfect++; ev(s, 'perfect', C.CAT_X, s.y); } else ev(s, 'pass', C.CAT_X, s.y);
      }
      if (p.x - half > C.CAT_X + C.CAT_R || p.x + half < C.CAT_X - C.CAT_R) continue;
      var gy = gapY(p, s.t), top = gy - p.g / 2, bot = gy + p.g / 2;
      if (hitRect(C.CAT_X, s.y, C.CAT_R, p.x - half, -200, p.x + half, top) ||
          hitRect(C.CAT_X, s.y, C.CAT_R, p.x - half, bot, p.x + half, C.GROUND + 200)) {
        if (bump(s, 'post')) break;
      }
    }
    if (!s.dead && s.y + C.CAT_R >= C.GROUND) {
      s.y = C.GROUND - C.CAT_R;
      if (s.inv === 0 && s.shield > 0) { bump(s, 'ground'); s.vy = C.FLAP; }
      else if (s.inv === 0) { s.dead = true; s.deadBy = 'ground'; }
      else if (s.vy > 0) s.vy = C.FLAP * 0.6;
    }
    s.t++;
  }

  // Play a whole run again from its seed and the steps where the player tapped.
  function replay(seed, flaps, maxTicks) {
    var s = create(seed), i = 0, lim = Math.min(maxTicks || C.MAX_TICKS, C.MAX_TICKS);
    while (!s.dead && s.t < lim) {
      var f = false;
      while (i < flaps.length && flaps[i] <= s.t) { if (flaps[i] === s.t) f = true; i++; }
      step(s, f);
    }
    return { score: s.score, ticks: s.t, dead: s.dead, pass: s.pass, fish: s.fish, perfect: s.perfect };
  }

  var API = { C: C, rng: rng, create: create, step: step, replay: replay, gapY: gapY, speed: speed, gap: gap, spacing: spacing };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  else root.FlappySim = API;
})(typeof self !== 'undefined' ? self : this);
