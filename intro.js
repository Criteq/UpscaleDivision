/*
 * Opening intro for the home page.
 *
 * Plays media/intro.mp4 full screen the first time a visitor opens the home
 * page in a browser session, then fades into the site. Visitors can skip it
 * (button or Esc) or turn the sound on. It is left out for visitors who ask
 * for reduced motion, and if the video cannot start it gets out of the way.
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
  try { sessionStorage.setItem("ud-intro-seen", "1"); } catch (e) {}

  var css = [
    "#ud-intro{position:fixed;inset:0;z-index:2147483647;background:#000;transition:opacity .9s ease}",
    "#ud-intro.ud-out{opacity:0;pointer-events:none}",
    "#ud-intro video{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#000}",
    "@media (min-aspect-ratio:4/3){#ud-intro video{object-fit:cover}}",
    "#ud-intro .ud-bar{position:absolute;left:0;right:0;bottom:0;display:flex;justify-content:space-between;align-items:center;gap:1rem;padding:1.25rem;background:linear-gradient(to top,rgba(0,0,0,.55),transparent)}",
    "@media (min-width:768px){#ud-intro .ud-bar{padding:1.75rem 2.5rem}}",
    "#ud-intro button{background:none;border:1px solid rgba(255,255,255,.35);color:#f2f0ea;padding:.6rem 1rem;cursor:pointer;font-family:var(--font-mono,ui-monospace,monospace);letter-spacing:.18em;text-transform:uppercase;font-size:.7rem;transition:background .15s,color .15s,border-color .15s}",
    "#ud-intro button:hover,#ud-intro button:focus-visible{background:#f2f0ea;color:#0b0c0e;border-color:#f2f0ea;outline:none}",
    "#ud-intro .ud-prog{position:absolute;left:0;bottom:0;height:2px;width:0;background:var(--accent,#e0332b)}"
  ].join("");

  var small = Math.max(screen.width, screen.height) < 1100 ||
    (navigator.connection && navigator.connection.saveData);
  var src = small ? "/media/intro-720.mp4" : "/media/intro.mp4";

  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  var box = document.createElement("div");
  box.id = "ud-intro";
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-label", "Upscale Division intro video");
  box.innerHTML =
    '<video muted playsinline autoplay preload="auto" poster="/media/intro-poster.jpg"></video>' +
    '<div class="ud-bar"><button type="button" class="ud-sound" aria-pressed="false">Sound on</button>' +
    '<button type="button" class="ud-skip">Skip intro →</button></div>' +
    '<div class="ud-prog"></div>';
  var video = box.querySelector("video");
  var sound = box.querySelector(".ud-sound");
  var skip = box.querySelector(".ud-skip");
  var prog = box.querySelector(".ud-prog");
  video.muted = true;
  video.src = src;

  var done = false, started = false;
  function finish() {
    if (done) return;
    done = true;
    cover.remove();
    box.classList.add("ud-out");
    try { video.pause(); } catch (e) {}
    document.removeEventListener("keydown", onKey);
    setTimeout(function () { box.remove(); st.remove(); }, 1000);
  }
  function onKey(e) { if (e.key === "Escape") finish(); }

  skip.addEventListener("click", finish);
  sound.addEventListener("click", function () {
    video.muted = !video.muted;
    sound.textContent = video.muted ? "Sound on" : "Sound off";
    sound.setAttribute("aria-pressed", String(!video.muted));
    if (video.paused) video.play().catch(function () {});
  });
  document.addEventListener("keydown", onKey);
  video.addEventListener("playing", function () { started = true; });
  video.addEventListener("timeupdate", function () {
    if (video.duration) prog.style.width = (100 * video.currentTime / video.duration) + "%";
  });
  // Fade out just before the very end so the logo hands over to the site.
  video.addEventListener("timeupdate", function () {
    if (video.duration && video.duration - video.currentTime < 0.35) finish();
  });
  video.addEventListener("ended", finish);
  video.addEventListener("error", finish);

  function mount() {
    document.body.appendChild(box);
    var p = video.play();
    if (p && p.catch) p.catch(finish);
    // If the video has not started after a few seconds (slow connection or
    // autoplay blocked), let the visitor into the site.
    setTimeout(function () { if (!started) finish(); }, 5000);
    // Hard stop in case playback stalls part way through.
    setTimeout(finish, 20000);
  }
  if (document.body) mount();
  else document.addEventListener("DOMContentLoaded", mount);
})();
