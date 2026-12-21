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

  // How hard it gets. n is how many posts have appeared, s is the score.
  function speed(s) { return Math.min(330, 225 + s * 2.5); }               // world units per second
  function gap(n) { return Math.max(232, 340 - n * 2.7); }                // room between the top and bottom post
  function spacing(n) { return Math.max(300, 430 - n * 3); }              // distance between posts
  function movingChance(n) { return n < 15 ? 0 : Math.min(0.8, 0.3 + (n - 15) * 0.02); }
  function amplitude(n) { return Math.min(85, 30 + (n - 15) * 2.5); }            // how far a moving post slides up and down
  function period(n) { return Math.max(300, 420 - (n - 15) * 4); }         // steps for one full slide (lower is faster)

  function create(seed) {
    return { t: 0, y: 430, vy: 0, posts: [], n: 0, score: 0, dead: false, deadBy: '', r: rng(seed), lastY: 460, lastAmp: 0 };
  }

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

  // One step of the game. flap is true on the step a tap lands.
  function step(s, flap) {
    if (s.dead) return;
    if (flap) s.vy = C.FLAP;
    s.vy = Math.min(C.MAXV, s.vy + C.GRAV * C.DT);
    s.y += s.vy * C.DT;
    if (s.y < C.CAT_R) { s.y = C.CAT_R; if (s.vy < 0) s.vy = 0; }

    var mv = speed(s.score) * C.DT, i, p;
    for (i = 0; i < s.posts.length; i++) s.posts[i].x -= mv;
    var last = s.posts.length ? s.posts[s.posts.length - 1] : null;
    if (!last) spawn(s, C.FIRST_X);
    else if (last.x + spacing(s.n) <= C.FIRST_X) spawn(s, last.x + spacing(s.n));
    while (s.posts.length && s.posts[0].x + C.POST_W < -40) s.posts.shift();

    var half = C.POST_W / 2;
    for (i = 0; i < s.posts.length; i++) {
      p = s.posts[i];
      if (!p.passed && p.x + half < C.CAT_X) { p.passed = true; s.score++; }
      if (p.x - half > C.CAT_X + C.CAT_R || p.x + half < C.CAT_X - C.CAT_R) continue;
      var gy = gapY(p, s.t), top = gy - p.g / 2, bot = gy + p.g / 2;
      if (hitRect(C.CAT_X, s.y, C.CAT_R, p.x - half, -200, p.x + half, top) ||
          hitRect(C.CAT_X, s.y, C.CAT_R, p.x - half, bot, p.x + half, C.GROUND + 200)) {
        s.dead = true; s.deadBy = 'post';
      }
    }
    if (s.y + C.CAT_R >= C.GROUND) { s.y = C.GROUND - C.CAT_R; s.dead = true; s.deadBy = s.deadBy || 'ground'; }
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
    return { score: s.score, ticks: s.t, dead: s.dead };
  }

  var API = { C: C, rng: rng, create: create, step: step, replay: replay, gapY: gapY, speed: speed, gap: gap, spacing: spacing };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  else root.FlappySim = API;
})(typeof self !== 'undefined' ? self : this);
