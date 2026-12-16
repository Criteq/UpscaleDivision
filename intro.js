/*
 * Opening intro for the home page.
 *
 * Plays media/intro.mp4 full screen every time a visitor opens the home page
 * (a full page load, not when they click back to it inside the site), then
 * fades into the site. Visitors can skip it (button or Esc) or turn the sound
 * on.
 *
 * When the video plays to the end, the UD mark on its last frame shrinks
 * and flies up into the header logo, while the site fades in around it
 * and the "Upscale Division" lettering appears beside it. Skipping the
 * intro just fades it out.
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

  // Where the UD mark sits in the video's last second, in video pixels
  // (1920 x 1080 frame). The logo zooms out slightly, so it is measured at
  // 9.6 s and at the end, and the moment the hand-off starts is read between.
  var LOGO_A = { t: 9.6, x0: 222, y0: 288, x1: 1709, y1: 797 };
  var LOGO_B = { t: 10.0, x0: 234, y0: 292, x1: 1697, y1: 792 };
  // The mark inside the header lockup image (1259 x 289) and inside the
  // stand-alone mark image (444 x 208), both in image pixels.
  var LOCKUP = { w: 1259, h: 289, x0: 16, y0: 18, x1: 619, y1: 272 };
  var MARK_SRC = "/__l5e/assets-v1/b270f198-6da9-4b8b-8e1b-ffad637fee45/mono_light.png";
  var MARK = { w: 444, h: 208, x0: 15, y0: 17, x1: 431, y1: 193 };
  var markImg = new Image();
  markImg.src = MARK_SRC;

  function logoOnScreen() {
    var k = Math.min(1, Math.max(0, (video.currentTime - LOGO_A.t) / (LOGO_B.t - LOGO_A.t)));
    function m(a, b) { return a + (b - a) * k; }
    var vw = video.clientWidth, vh = video.clientHeight;
    var fw = video.videoWidth || 1920, fh = video.videoHeight || 1080;
    var fit = getComputedStyle(video).objectFit;
    var sc = (fit === "cover" ? Math.max : Math.min)(vw / fw, vh / fh) * (fw / 1920);
    var ox = (vw - 1920 * sc) / 2, oy = (vh - 1080 * sc) / 2;
    var x0 = m(LOGO_A.x0, LOGO_B.x0), y0 = m(LOGO_A.y0, LOGO_B.y0);
    var x1 = m(LOGO_A.x1, LOGO_B.x1), y1 = m(LOGO_A.y1, LOGO_B.y1);
    return { x: ox + x0 * sc, y: oy + y0 * sc, w: (x1 - x0) * sc, h: (y1 - y0) * sc };
  }

  // The UD mark flies from the video into the header logo.
  function fly() {
    var head = document.querySelector('header a[aria-label="Upscale Division home"] img');
    if (!head || !markImg.complete || !markImg.naturalWidth) return false;
    var H = head.getBoundingClientRect();
    if (!H.width || H.bottom < 0) return false;
    var T = {
      x: H.left + H.width * LOCKUP.x0 / LOCKUP.w,
      y: H.top + H.height * LOCKUP.y0 / LOCKUP.h,
      w: H.width * (LOCKUP.x1 - LOCKUP.x0) / LOCKUP.w,
      h: H.height * (LOCKUP.y1 - LOCKUP.y0) / LOCKUP.h
    };
    var L = logoOnScreen();
    var mw = MARK.x1 - MARK.x0, mh = MARK.y1 - MARK.y0;

    var el = document.createElement("div");
    el.setAttribute("aria-hidden", "true");
    el.style.cssText = "position:fixed;z-index:2147483647;pointer-events:none;transform-origin:0 0;will-change:transform;" +
      "left:" + T.x + "px;top:" + T.y + "px;width:" + T.w + "px;height:" + T.h + "px;" +
      "transform:translate(" + (L.x - T.x) + "px," + (L.y - T.y) + "px) scale(" + (L.w / T.w) + "," + (L.h / T.h) + ")";
    var img = markImg.cloneNode();
    img.alt = "";
    img.style.cssText = "position:absolute;max-width:none;" +
      "width:" + (100 * MARK.w / mw) + "%;height:" + (100 * MARK.h / mh) + "%;" +
      "left:" + (-100 * MARK.x0 / mw) + "%;top:" + (-100 * MARK.y0 / mh) + "%";
    el.appendChild(img);
    document.body.appendChild(el);

    // The black screen stays, without the video, so only the mark moves.
    video.style.visibility = "hidden";
    box.querySelector(".ud-bar").style.display = "none";
    prog.style.display = "none";
    head.style.opacity = "0";

    el.getBoundingClientRect();
    setTimeout(function () {
      el.style.transition = "transform 1.15s cubic-bezier(.65,0,.25,1)";
      el.style.transform = "none";
      box.style.transition = "opacity .9s ease .35s";
      box.classList.add("ud-out");
    }, 120);
    setTimeout(function () {
      head.style.transition = "opacity .35s ease";
      head.style.opacity = "1";
      el.style.transition = "opacity .35s ease";
      el.style.opacity = "0";
    }, 1300);
    setTimeout(function () {
      el.remove();
      head.style.transition = "";
      head.style.opacity = "";
    }, 1750);
    return true;
  }

  function finish(atEnd) {
    if (done) return;
    done = true;
    clearTimeout(waitTimer);
    if (atEnd === true && fly()) {
      cover.remove();
      document.removeEventListener("keydown", onKey);
      setTimeout(function () { box.remove(); st.remove(); }, 1800);
      return;
    }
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
    if (video.duration - video.currentTime < 0.35) finish(true);
  });
  video.addEventListener("ended", function () { finish(true); });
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
