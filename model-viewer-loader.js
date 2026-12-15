/*
 * Loads the 3D viewer (Google <model-viewer>) only on pages that show a
 * model, such as the C6 GTX page, including when visitors arrive there
 * through the site menu without a full page load.
 */
(function () {
  // Tell model-viewer where the bundled Draco decoder lives (the model is
  // Draco-compressed). Must be set before model-viewer's script runs.
  self.ModelViewerElement = self.ModelViewerElement || {};
  self.ModelViewerElement.dracoDecoderLocation = "/vendor/draco/";

  var css = [
    ".c6-viewer{position:relative;margin-top:1.5rem;aspect-ratio:4/5;border:1px solid var(--border);background:radial-gradient(ellipse at 50% 60%,oklch(24% .004 260) 0%,var(--background) 70%);overflow:hidden}",
    "@media (min-width:768px){.c6-viewer{aspect-ratio:16/9}}",
    ".c6-viewer model-viewer{position:absolute;inset:0;width:100%;height:100%;background:transparent;--poster-color:transparent;--progress-bar-color:var(--accent);--progress-bar-height:2px}",
    ".c6-viewer model-viewer:focus{outline:none}",
    ".c6-viewer model-viewer:focus-visible{outline:1px solid var(--accent);outline-offset:-1px}",
    ".c6-viewer .c6-ar{position:absolute;right:1rem;bottom:1rem;background:var(--background);color:var(--foreground);border:1px solid var(--foreground);padding:.6rem 1rem;cursor:pointer}",
    ".c6-viewer .c6-ar:hover{background:var(--foreground);color:var(--background)}",
    ".c6-viewer .c6-mouse{display:none}",
    "@media (hover:hover) and (pointer:fine){.c6-viewer .c6-mouse{display:inline}.c6-viewer .c6-touch{display:none}}",
    ".c6-viewer .c6-hint{position:absolute;left:1rem;bottom:1rem;color:var(--muted-foreground);pointer-events:none}"
  ].join("");

  var loaded = false;
  function load() {
    if (loaded) return;
    loaded = true;
    var st = document.createElement("style");
    st.textContent = css;
    document.head.appendChild(st);
    var s = document.createElement("script");
    s.type = "module";
    s.src = "/vendor/model-viewer/model-viewer.min.js";
    document.head.appendChild(s);
  }

  // On wider screens the viewer is landscape, so start the camera closer;
  // on phones keep the default framing so the whole car fits.
  var wide = window.matchMedia("(min-width: 768px)");
  function frame() {
    var mvs = document.querySelectorAll(".c6-viewer model-viewer");
    for (var i = 0; i < mvs.length; i++) {
      var orbit = wide.matches ? "35deg 75deg 78%" : "35deg 75deg auto";
      if (mvs[i].getAttribute("camera-orbit") !== orbit) mvs[i].setAttribute("camera-orbit", orbit);
    }
  }
  wide.addEventListener("change", frame);

  function tick() {
    if (!loaded && document.querySelector("model-viewer")) load();
    frame();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", tick);
  } else {
    tick();
  }
  new MutationObserver(tick).observe(document.documentElement, { childList: true, subtree: true });
})();
