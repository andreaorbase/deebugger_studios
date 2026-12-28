// Motion for the home page. Each part plays once, when the visitor scrolls to it.
// The styles are under "Motion" in global.css. Without this script, everything simply shows.

// ---- Easy to change ----
var SWEEP = { toBefore: 0.45, hold: 0.3, toAfter: 1.2, holdAfter: 0.45, back: 0.7 }; // seconds
var SWEEP_GAP = 0.22; // seconds between one picture and the next
// ------------------------

function whenSeen(elements, options, play) {
  var watcher = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      watcher.unobserve(e.target);
      play(e.target);
    });
  }, options);
  elements.forEach(function (el) { watcher.observe(el); });
}

// Waits in its start state until it is seen. Parts already on the screen, or above it, stay as they are.
function reveal(elements, margin) {
  var below = elements.filter(function (el) { return el.getBoundingClientRect().top > window.innerHeight; });
  below.forEach(function (el) { el.classList.add("is-waiting"); });
  whenSeen(below, { rootMargin: "0px 0px " + margin + " 0px" }, function (el) {
    el.classList.replace("is-waiting", "is-playing");
  });
}

// Moves the handle to "before", then to "after", then back to where it was
function setUpSweep(frame, order) {
  var range = frame.querySelector(".ba-range");
  var raf = 0, touched = false;

  function show(value) { frame.style.setProperty("--pos", value + "%"); }
  // The visitor takes over from wherever the handle is
  function takeOver() {
    touched = true;
    if (!raf) return;
    cancelAnimationFrame(raf); raf = 0;
    range.value = parseFloat(frame.style.getPropertyValue("--pos"));
  }
  frame.addEventListener("pointerdown", takeOver, true);
  frame.addEventListener("keydown", takeOver, true);

  return function () {
    if (touched) return;
    var rest = Number(range.value);
    var moves = [[rest, 97, SWEEP.toBefore], [97, 97, SWEEP.hold], [97, 3, SWEEP.toAfter], [3, 3, SWEEP.holdAfter], [3, rest, SWEEP.back]];
    var start = performance.now() + order * SWEEP_GAP * 1000;
    raf = requestAnimationFrame(function tick(now) {
      var t = Math.max(0, (now - start) / 1000), i = 0;
      while (i < moves.length && t >= moves[i][2]) t -= moves[i++][2];
      if (i === moves.length) { raf = 0; show(rest); return; }
      var part = t / moves[i][2];
      show(moves[i][0] + (moves[i][1] - moves[i][0]) * part * part * (3 - 2 * part));
      raf = requestAnimationFrame(tick);
    });
  };
}

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  var frames = Array.from(document.querySelectorAll("#projects .ba-frame"));
  var sweeps = new Map(frames.map(function (frame, i) { return [frame, setUpSweep(frame, i)]; }));
  whenSeen(frames, { threshold: 0.6 }, function (frame) { sweeps.get(frame)(); });

  whenSeen(Array.from(document.querySelectorAll(".about-art")), { threshold: 0.6 }, function (art) { art.classList.add("is-playing"); });

  reveal(Array.from(document.querySelectorAll(".steps")), "-30%");
  reveal(Array.from(document.querySelectorAll(".reviews > figure")), "-15%");
}
