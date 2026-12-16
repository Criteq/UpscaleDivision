/*
 * Opening intro for the home page.
 *
 * Plays media/intro.mp4 full screen every time a visitor opens the home page
 * (a full page load, not when they click back to it inside the site), then
 * fades into the site. Visitors can skip it (button or Esc) or turn the sound
 * on.
 *
 * When the browser will not start a video by itself (for example an iPhone
 * in Low Power Mode), or the visitor has asked their device for reduced
 * motion, the intro waits on its first frame with "Play intro" and
 * "Enter site" buttons instead of playing straight away.
 *
 * A small inline script in index.html's <head> adds the "ud-intro-css" style
 * (a black cover) before the page paints, so the site does not flash first.
 * To turn the intro off, remove that inline script and this file's <script>
 * tag from index.html.
 */
(function () {
  var cover = document.getElementById("ud-intro-css");
  if (!cover) return;
  window.__udIntro = true;

  var css = [
    "#ud-intro{position:fixed;inset:0;z-index:2147483647;background:#000;transition:opacity .9s ease}",
    "#ud-intro.ud-out{opacity:0;pointer-events:none}",
    "#ud-intro video{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#000}",
    "@media (min-aspect-ratio:4/3){#ud-intro video{object-fit:cover}}",
    "#ud-intro .ud-bar{position:absolute;left:0;right:0;bottom:0;display:flex;justify-content:space-between;align-items:center;gap:1rem;padding:1.25rem;background:linear-gradient(to top,rgba(0,0,0,.55),transparent)}",
    "@media (min-width:768px){#ud-intro .ud-bar{padding:1.75rem 2.5rem}}",
    "#ud-intro button{background:none;border:1px solid rgba(255,255,255,.35);color:#f2f0ea;padding:.6rem 1rem;cursor:pointer;font-family:var(--font-mono,ui-monospace,monospace);letter-spacing:.18em;text-transform:uppercase;font-size:.7rem;transition:background .15s,color .15s,border-color .15s}",
    "#ud-intro button:hover,#ud-intro button:focus-visible{background:#f2f0ea;color:#0b0c0e;border-color:#f2f0ea;outline:none}",
    "#ud-intro .ud-prog{position:absolute;left:0;bottom:0;height:2px;width:0;background:var(--accent,#e0332b)}",
    "#ud-intro .ud-start{position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;gap:1rem;background:rgba(0,0,0,.45)}",
    "#ud-intro.ud-wait .ud-start{display:flex}",
    "#ud-intro.ud-wait .ud-bar{display:none}",
    "#ud-intro .ud-start .ud-play{padding:1rem 2rem;font-size:.8rem;background:#f2f0ea;color:#0b0c0e;border-color:#f2f0ea}",
    "#ud-intro .ud-start .ud-play:hover{opacity:.85}",
    "#ud-intro .ud-start .ud-enter{border:0;color:rgba(242,240,234,.75)}",
    "#ud-intro .ud-start .ud-enter:hover{background:none;color:#f2f0ea}"
  ].join("");

  var small = Math.max(screen.width, screen.height) < 1100 ||
    (navigator.connection && navigator.connection.saveData);
  var src = small ? "/media/intro-720.mp4" : "/media/intro.mp4";
  var calm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  var box = document.createElement("div");
  box.id = "ud-intro";
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-label", "Upscale Division intro video");
  box.innerHTML =
    '<video muted playsinline preload="auto" poster="/media/intro-poster.jpg"></video>' +
    '<div class="ud-bar"><button type="button" class="ud-sound" aria-pressed="false">Sound on</button>' +
    '<button type="button" class="ud-skip">Skip intro →</button></div>' +
    '<div class="ud-start"><button type="button" class="ud-play">Play intro ▶</button>' +
    '<button type="button" class="ud-enter">Enter site →</button></div>' +
    '<div class="ud-prog"></div>';
  var video = box.querySelector("video");
  var sound = box.querySelector(".ud-sound");
  var prog = box.querySelector(".ud-prog");
  video.muted = true;
  video.src = src;

  var done = false, started = false, waiting = false, waitTimer;
  function finish() {
    if (done) return;
    done = true;
    clearTimeout(waitTimer);
    cover.remove();
    box.classList.add("ud-out");
    try { video.pause(); } catch (e) {}
    document.removeEventListener("keydown", onKey);
    setTimeout(function () { box.remove(); st.remove(); }, 1000);
  }
  function onKey(e) { if (e.key === "Escape") finish(); }
  function setSound(on) {
    video.muted = !on;
    sound.textContent = on ? "Sound off" : "Sound on";
    sound.setAttribute("aria-pressed", String(on));
  }

  // Show the first frame with Play / Enter buttons and wait for the visitor.
  function wait() {
    if (done || started) return;
    waiting = true;
    box.classList.add("ud-wait");
    box.querySelector(".ud-play").focus();
  }

  box.querySelector(".ud-skip").addEventListener("click", finish);
  box.querySelector(".ud-enter").addEventListener("click", finish);
  box.querySelector(".ud-play").addEventListener("click", function () {
    // A tap lets the browser play with sound.
    setSound(true);
    box.classList.remove("ud-wait");
    video.play().catch(function () {
      setSound(false);
      video.play().catch(finish);
    });
  });
  sound.addEventListener("click", function () {
    setSound(video.muted);
    if (video.paused) video.play().catch(function () {});
  });
  document.addEventListener("keydown", onKey);
  video.addEventListener("playing", function () { started = true; clearTimeout(waitTimer); });
  video.addEventListener("timeupdate", function () {
    if (!video.duration) return;
    prog.style.width = (100 * video.currentTime / video.duration) + "%";
    // Fade out just before the very end so the logo hands over to the site.
    if (video.duration - video.currentTime < 0.35) finish();
  });
  video.addEventListener("ended", finish);
  video.addEventListener("error", finish);

  function mount() {
    document.body.appendChild(box);
    if (calm) { wait(); return; }
    var p = video.play();
    if (p && p.catch) p.catch(wait);
    // If the video still has not started after a few seconds (slow connection
    // or a browser that holds autoplay back), offer the Play button.
    waitTimer = setTimeout(function () { if (!started && !waiting) wait(); }, 4000);
  }
  if (document.body) mount();
  else document.addEventListener("DOMContentLoaded", mount);
})();
