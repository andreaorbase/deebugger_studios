/* Top of the page animation. Units match the 1600 x 1600 artwork.
   It plays the four scenes, then the same scenes backward, and repeats. */
(function () {
  var canvas = document.getElementById("duck-animation");
  if (!canvas) return;

  // ---- Easy to change ----
  var SCENE = 1;                                    // seconds per scene
  var HOLD = { start: 0.2, code: 0.25, end: 0.3 };  // short pauses
  var CODE = ">_ edit().polish().send();";
  var HUES = ["#8e6bd9", "#7db6d1", "#5db56a", "#fbcb37"]; // slider, bottom to top
  // ------------------------

  var VIEW = { x: 165, y: 288, w: 1326, h: 1190 };
  var ctx = canvas.getContext("2d");
  var button = canvas.parentNode;
  var img = {};
  var names = ["duck-light", "duck-body", "duck-face", "duck-flat", "duck-gray", "eye-open", "eye-closed", "timeline", "playhead"];

  function rgb(hex) { return [1, 3, 5].map(function (i) { return parseInt(hex.substr(i, 2), 16); }); }
  function css(c) { return "rgb(" + c.map(Math.round).join(",") + ")"; }
  function clamp(v) { return Math.max(0, Math.min(1, v)); }
  function ease(v) { v = clamp(v); return v * v * (3 - 2 * v); }
  function mix(a, b, t) { return a + (b - a) * t; }
  var STOPS = HUES.map(rgb);
  function hueAt(t) {
    var p = clamp(t) * (STOPS.length - 1), i = Math.min(STOPS.length - 2, Math.floor(p));
    return STOPS[i].map(function (v, k) { return mix(v, STOPS[i + 1][k], p - i); });
  }
  function box(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
  function sheet(size) { var c = document.createElement("canvas"); c.width = c.height = size; return c; }

  // Body shape filled with any color
  var tint = sheet(720), tintColor = "";
  function tinted(color) {
    if (color === tintColor) return tint;
    var g = tint.getContext("2d");
    g.globalCompositeOperation = "source-over"; g.clearRect(0, 0, 720, 720); g.drawImage(img["duck-body"], 0, 0);
    g.globalCompositeOperation = "source-in"; g.fillStyle = color; g.fillRect(0, 0, 720, 720);
    tintColor = color; return tint;
  }
  var plain; // gray silhouette, no features
  function silhouette() {
    if (plain) return plain;
    plain = sheet(720); var g = plain.getContext("2d");
    g.drawImage(img["duck-gray"], 0, 0); g.globalCompositeOperation = "source-in"; g.fillStyle = "#8b8a85"; g.fillRect(0, 0, 720, 720);
    return plain;
  }
  var bits = sheet(720), bitTick = -1;
  function binary(time) {
    var tick = Math.floor(time * 5);
    if (tick === bitTick) return bits;
    bitTick = tick;
    var g = bits.getContext("2d"), w = 25, h = 33;
    g.globalCompositeOperation = "source-over"; g.clearRect(0, 0, 720, 720);
    g.font = "700 38px 'JetBrains Mono', monospace"; g.textBaseline = "middle"; g.textAlign = "center";
    for (var r = 0; r * h < 720; r++) for (var c = 0; c * w < 720; c++) {
      var n = Math.abs(Math.sin(r * 12.9 + c * 78.2) * 43758.5) % 1;       // fixed noise per place
      var flips = Math.floor((tick + n * 40) / (6 + n * 20));              // each place flips at its own pace
      g.fillStyle = c * w > 560 && r * h > 220 && r * h < 316 ? "#ff9a4d" : "#5db56a";
      g.fillText((Math.floor(n * 97) + flips) % 2, c * w + w / 2, r * h + h / 2 + 2);
    }
    g.globalCompositeOperation = "destination-in"; g.drawImage(silhouette(), 0, 0);
    g.globalCompositeOperation = "destination-out"; g.beginPath(); g.ellipse(558, 210, 24, 32, 0, 0, 7); g.fill();
    return bits;
  }
  // Pictures shown small are shrunk in steps first, so their edges stay smooth
  var small = {};
  function mini(key, source) {
    if (small[key]) return small[key];
    var from = source;
    [360, 180].forEach(function (n) { var c = sheet(n), g = c.getContext("2d"); g.imageSmoothingQuality = "high"; g.drawImage(from, 0, 0, n, n); from = c; });
    return (small[key] = from);
  }
  function smallDuck(x, y, s, color) {
    var c = sheet180, g = c.getContext("2d");
    g.globalCompositeOperation = "source-over"; g.clearRect(0, 0, 180, 180); g.drawImage(mini("body", img["duck-body"]), 0, 0);
    g.globalCompositeOperation = "source-in"; g.fillStyle = color; g.fillRect(0, 0, 180, 180);
    g.globalCompositeOperation = "source-over"; g.drawImage(mini("light", img["duck-light"]), 0, 0); g.drawImage(mini("face", img["duck-face"]), 0, 0);
    ctx.drawImage(c, x, y, s, s);
  }
  var sheet180 = sheet(180);
  function fullDuck(x, y, s, color) {
    ctx.drawImage(tinted(color), x, y, s, s);
    ctx.drawImage(img["duck-light"], x, y, s, s);
    ctx.drawImage(img["duck-face"], x, y, s, s);
  }

  function hsb(c) {
    var hi = Math.max.apply(0, c), lo = Math.min.apply(0, c);
    return { s: hi ? (hi - lo) / hi : 0, b: hi / 255, pure: c.map(function (v) { return hi === lo ? 255 : (v - lo) / (hi - lo) * 255; }) };
  }
  function slider(x, stops, value, fill) {
    var g = ctx.createLinearGradient(0, 1165, 0, 442);
    stops.forEach(function (c, i) { g.addColorStop(i / (stops.length - 1), css(c)); });
    ctx.fillStyle = g; box(x, 410, 50, 787, 25); ctx.fill();
    var y = mix(1165, 442, value);
    ctx.shadowColor = "rgba(0,0,0,.45)"; ctx.shadowBlur = 8 * ctx.getTransform().a;
    ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(x + 25, y, 30, 0, 7); ctx.fill();
    ctx.shadowColor = "transparent";
    ctx.fillStyle = css(fill); ctx.beginPath(); ctx.arc(x + 25, y, 18, 0, 7); ctx.fill();
  }

  // s = seconds into the forward play, clock = real time for blinking and flicker
  var A = HOLD.start, B = A + SCENE, C = B + SCENE, D = C + SCENE, E = D + HOLD.code, F = E + SCENE, END = F + HOLD.end;
  function draw(s, clock) {
    var k = canvas.width / VIEW.w;
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, canvas.width, canvas.height); ctx.imageSmoothingQuality = "high";
    ctx.setTransform(k, 0, 0, k, -VIEW.x * k, -VIEW.y * k);
    var size = ease((s - A) / SCENE), hue = ease((s - B) / SCENE), typed = clamp((s - C) / (SCENE * 0.92)), hide = (s - E) / SCENE;
    var color = hueAt(hue), c = css(color), tone = hsb(color);

    // frame
    ctx.strokeStyle = "rgba(255,255,255,.3)"; ctx.lineWidth = 2;
    box(400, 400, 800, 800, 30); ctx.stroke(); box(419, 419, 762, 762, 20); ctx.stroke();
    ctx.beginPath();
    [[800, 410, 0, 16], [800, 1174, 0, 16], [410, 800, 16, 0], [1174, 800, 16, 0]].forEach(function (m) { ctx.moveTo(m[0], m[1]); ctx.lineTo(m[0] + m[2], m[1] + m[3]); });
    ctx.stroke();

    // timeline, scene 1
    ctx.drawImage(img.timeline, 177, 1219);
    ctx.drawImage(img.playhead, mix(1414, 384, size), 1222);

    // sliders, scene 2
    slider(202, STOPS, hue, color);
    slider(264, [[tone.b * 255, tone.b * 255, tone.b * 255], tone.pure.map(function (v) { return v * tone.b; })], tone.s, color);
    slider(326, [[27, 27, 28], tone.pure.map(function (v) { return mix(255, v, tone.s); })], tone.b, color);

    // code line, scene 3
    ctx.font = "700 66px 'JetBrains Mono', Consolas, monospace"; ctx.textBaseline = "alphabetic"; ctx.textAlign = "left";
    var step = ctx.measureText("0").width, count = 2 + Math.round(typed * (CODE.length - 2));
    for (var i = 0; i < count; i++) {
      ctx.fillStyle = i < 2 ? "#5db56a" : /[a-z]/.test(CODE[i]) ? "#9bdbe8" : "#f4f3ef";
      ctx.fillText(CODE[i], 396 + i * step, 352);
    }
    if ((typed > 0 && typed < 1) || Math.floor(clock * 1.8) % 2 === 0) { ctx.fillStyle = "#fbcb37"; ctx.fillRect(402 + count * step, 302, 7, 60); }

    // duck in the middle, scene 4 takes its layers off
    var off = [0, 1, 2, 3].map(function (n) { return clamp((hide - 0.06 - n * 0.24) / 0.16); });
    var d = 567 * mix(0.25, 1, size), x = 800 - d / 2, y = 800 - d / 2;
    if (off[3] > 0) ctx.drawImage(binary(clock), x, y, d, d);
    [function () { ctx.drawImage(silhouette(), x, y, d, d); },
     function () { ctx.drawImage(img["duck-gray"], x, y, d, d); },
     function () { ctx.drawImage(img["duck-flat"], x, y, d, d); },
     function () { fullDuck(x, y, d, c); }].forEach(function (paint, n) {
      var gone = off[3 - n], above = n < 3 ? off[2 - n] : 1;
      if (gone >= 1 || above <= 0) return;
      // the full duck fades as one picture
      if (n === 3 && gone > 0) { fade.width = fade.height = 720; var main = ctx, g = fade.getContext("2d"); ctx = g; fullDuck(0, 0, 720, c); ctx = main; ctx.globalAlpha = 1 - gone; ctx.drawImage(fade, x, y, d, d); }
      else { ctx.globalAlpha = 1 - gone; paint(); }
      ctx.globalAlpha = 1;
    });

    // layers panel
    for (var r = 0; r < 4; r++) {
      var top = 399 + r * 204.33, closed = off[r] >= 0.5;
      ctx.fillStyle = "#22282c"; box(1217, top, 259, 188, 26); ctx.fill();
      ctx.globalAlpha = closed ? 0.55 : 1;
      ctx.drawImage(img[closed ? "eye-closed" : "eye-open"], 1235, top + 73);
      ctx.globalAlpha = mix(1, 0.25, off[r]);
      var tx = 1328, ty = top + 29, ts = 130;
      if (r === 0) smallDuck(tx, ty, ts, c); else ctx.drawImage(r === 1 ? mini("flat", img["duck-flat"]) : r === 2 ? mini("gray", img["duck-gray"]) : mini("plain", silhouette()), tx, ty, ts, ts);
      ctx.globalAlpha = 1;
    }
  }
  var fade = sheet(720);

  function resize() {
    var w = Math.round(canvas.clientWidth * Math.min(2, window.devicePixelRatio || 1));
    if (w && canvas.width !== w) { canvas.width = w; canvas.height = Math.round(w * VIEW.h / VIEW.w); return true; }
  }

  var clock = 0, last = 0, raf = 0, visible = true, paused = false, ready = false;
  var still = window.matchMedia("(prefers-reduced-motion: reduce)");
  function position() { var p = clock % (END * 2); return p < END ? p : END * 2 - p; }
  function frame(now) {
    clock += Math.min(0.1, (now - last) / 1000); last = now;
    draw(position(), clock); raf = requestAnimationFrame(frame);
  }
  function update() {
    cancelAnimationFrame(raf); raf = 0;
    if (!ready) return;
    var run = visible && !paused && !still.matches;
    button.setAttribute("aria-label", paused || still.matches ? "Play the duck animation" : "Pause the duck animation");
    if (run) { last = performance.now(); raf = requestAnimationFrame(frame); }
    else draw(still.matches ? D : position(), clock);
  }
  button.addEventListener("click", function () { paused = !paused; update(); });
  still.addEventListener("change", update);
  if ("IntersectionObserver" in window) new IntersectionObserver(function (e) { visible = e[0].isIntersecting; update(); }).observe(canvas);
  if ("ResizeObserver" in window) new ResizeObserver(function () { if (resize() && ready && !raf) update(); }).observe(canvas);

  Promise.all(names.map(function (n) {
    return new Promise(function (ok, no) { var i = new Image(); i.onload = ok; i.onerror = no; i.src = "assets/hero/" + n + ".webp"; img[n] = i; });
  }).concat(document.fonts.load("700 66px 'JetBrains Mono'").catch(function () {}))).then(function () {
    ready = true; resize(); update(); button.classList.add("is-ready");
  }).catch(function () {}); // if a file is missing, the still duck stays

  window.duckAnimation = { draw: function (s, t) { cancelAnimationFrame(raf); paused = true; resize(); draw(s, t === undefined ? s : t); }, length: END };
})();
