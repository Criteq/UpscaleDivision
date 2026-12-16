/*
 * Register interest form.
 *
 * Turns every "Register interest" link (mailto:...interest) into a popup form
 * that collects name, email, phone, location, vehicle and a message.
 *
 * Submissions are emailed to INBOX through FormSubmit (formsubmit.co), a
 * free service with no account. The very first submission makes FormSubmit
 * send INBOX an "Activate Form" email; click its link once and every
 * submission after that arrives as an email. If sending fails, the form
 * opens the visitor's own email app with their details filled in instead.
 */
(function () {
  var INBOX = "upscaledivision@gmail.com";

  var css = [
    "#ri-overlay{position:fixed;inset:0;z-index:100;display:flex;align-items:center;justify-content:center;padding:1.25rem;background:oklch(0% 0 0/.7);backdrop-filter:blur(4px);opacity:0;transition:opacity .2s}",
    "#ri-overlay.ri-open{opacity:1}",
    "#ri-panel{position:relative;width:100%;max-width:34rem;max-height:calc(100svh - 2.5rem);overflow-y:auto;background:var(--background);color:var(--foreground);border:1px solid var(--border);padding:2rem;font-family:inherit}",
    "@media (min-width:768px){#ri-panel{padding:2.5rem}}",
    "#ri-close{position:absolute;top:1rem;right:1rem;background:none;border:0;color:var(--muted-foreground);cursor:pointer;padding:.5rem;line-height:0}",
    "#ri-close:hover{color:var(--foreground)}",
    "#ri-panel h2{margin-top:.75rem;font-size:1.875rem}",
    "#ri-panel .ri-sub{margin-top:.75rem;font-size:.875rem;color:var(--muted-foreground)}",
    "#ri-form{margin-top:2rem;display:grid;gap:1.25rem}",
    "@media (min-width:640px){#ri-form .ri-two{display:grid;grid-template-columns:1fr 1fr;gap:1.25rem}}",
    "#ri-form .ri-two{display:grid;gap:1.25rem}",
    "#ri-form label{display:block;color:var(--muted-foreground);margin-bottom:.5rem}",
    "#ri-form input,#ri-form select,#ri-form textarea{width:100%;background:transparent;color:var(--foreground);border:1px solid var(--input);border-radius:0;padding:.75rem .875rem;font:inherit;font-size:.9rem;outline:none;transition:border-color .15s}",
    "#ri-form select option{background:var(--background);color:var(--foreground)}",
    "#ri-form textarea{min-height:6rem;resize:vertical}",
    "#ri-form input:focus,#ri-form select:focus,#ri-form textarea:focus{border-color:var(--accent)}",
    "#ri-form .ri-req{color:var(--accent)}",
    "#ri-form .ri-consent{display:flex;gap:.75rem;align-items:flex-start;font-size:.8rem;color:var(--muted-foreground)}",
    "#ri-form .ri-consent input{width:auto;margin-top:.2rem;accent-color:var(--accent)}",
    "#ri-submit{justify-self:start;margin-top:.5rem;background:transparent;color:var(--foreground);border:1px solid var(--foreground);padding:.75rem 1.5rem;cursor:pointer;transition:background .15s,color .15s}",
    "#ri-submit:hover{background:var(--foreground);color:var(--background)}",
    "#ri-submit[disabled]{opacity:.5;cursor:wait}",
    "#ri-error{font-size:.85rem;color:var(--accent)}",
    ".ri-hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}"
  ].join("");

  var RELEASES = [
    "Center Lock and Wheel Package",
    "C6 GTX Widebody Kit"
  ];

  function el(html) {
    var t = document.createElement("template");
    t.innerHTML = html.trim();
    return t.content.firstChild;
  }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  // Work out which release a link is for, from its card heading or subject.
  function releaseFor(link) {
    var card = link.closest("div");
    var h = card && card.querySelector("h3");
    if (h && h.textContent.trim()) {
      var t = h.textContent.trim();
      for (var i = 0; i < RELEASES.length; i++) {
        if (RELEASES[i].toLowerCase() === t.toLowerCase()) return RELEASES[i];
      }
      return t;
    }
    var subj = decodeURIComponent((link.href.split("subject=")[1] || "")).toLowerCase();
    if (subj.indexOf("wheel") > -1) return RELEASES[0];
    if (subj.indexOf("c6") > -1) return RELEASES[1];
    return "";
  }

  var overlay, lastFocus;

  function close() {
    if (!overlay) return;
    overlay.classList.remove("ri-open");
    document.removeEventListener("keydown", onKey);
    document.documentElement.style.overflow = "";
    var o = overlay;
    overlay = null;
    setTimeout(function () { o.remove(); }, 200);
    if (lastFocus) lastFocus.focus();
  }

  function onKey(e) {
    if (e.key === "Escape") close();
  }

  function open(release) {
    if (overlay) return;
    lastFocus = document.activeElement;
    if (!document.getElementById("ri-style")) {
      var st = document.createElement("style");
      st.id = "ri-style";
      st.textContent = css;
      document.head.appendChild(st);
    }

    var options = RELEASES.map(function (r) {
      return '<option value="' + esc(r) + '"' + (r === release ? " selected" : "") + ">" + esc(r) + "</option>";
    }).join("");
    if (release && RELEASES.indexOf(release) === -1) {
      options = '<option selected value="' + esc(release) + '">' + esc(release) + "</option>" + options;
    }

    overlay = el(
      '<div id="ri-overlay" class="auto">' +
        '<div id="ri-panel" role="dialog" aria-modal="true" aria-labelledby="ri-title">' +
          '<button id="ri-close" type="button" aria-label="Close">' +
            '<svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M3.3 3.3a1 1 0 0 1 1.4 0L8 6.6l3.3-3.3a1 1 0 1 1 1.4 1.4L9.4 8l3.3 3.3a1 1 0 0 1-1.4 1.4L8 9.4l-3.3 3.3a1 1 0 0 1-1.4-1.4L6.6 8 3.3 4.7a1 1 0 0 1 0-1.4Z"/></svg>' +
          "</button>" +
          '<div id="ri-body">' +
            '<p class="label-mono" style="color:var(--accent)">Upcoming release</p>' +
            '<h2 id="ri-title" class="display">Register interest</h2>' +
            '<p class="ri-sub">Leave your details and we\'ll contact you when allocations open.</p>' +
            '<form id="ri-form" novalidate>' +
              '<div><label class="label-mono" for="ri-release">Release</label><select id="ri-release" name="release">' + options + "</select></div>" +
              '<div><label class="label-mono" for="ri-name">Full name <span class="ri-req">*</span></label><input id="ri-name" name="name" autocomplete="name" required></div>' +
              '<div class="ri-two">' +
                '<div><label class="label-mono" for="ri-email">Email <span class="ri-req">*</span></label><input id="ri-email" name="email" type="email" autocomplete="email" required></div>' +
                '<div><label class="label-mono" for="ri-phone">Phone <span class="ri-req">*</span></label><input id="ri-phone" name="phone" type="tel" autocomplete="tel" required></div>' +
              "</div>" +
              '<div class="ri-two">' +
                '<div><label class="label-mono" for="ri-location">City / State</label><input id="ri-location" name="location" autocomplete="address-level2"></div>' +
                '<div><label class="label-mono" for="ri-vehicle">Your vehicle</label><input id="ri-vehicle" name="vehicle" placeholder="e.g. 2008 Corvette C6"></div>' +
              "</div>" +
              '<div><label class="label-mono" for="ri-message">Message</label><textarea id="ri-message" name="message" placeholder="Anything we should know?"></textarea></div>' +
              '<label class="ri-consent"><input type="checkbox" name="updates" value="yes" checked> Keep me updated about Upscale Division releases.</label>' +
              '<div class="ri-hp" aria-hidden="true"><input name="_gotcha" tabindex="-1" autocomplete="off"></div>' +
              '<p id="ri-error" role="alert" hidden></p>' +
              '<button id="ri-submit" class="label-mono" type="submit">Submit</button>' +
            "</form>" +
          "</div>" +
        "</div>" +
      "</div>"
    );

    document.body.appendChild(overlay);
    document.documentElement.style.overflow = "hidden";
    requestAnimationFrame(function () { overlay.classList.add("ri-open"); });
    overlay.addEventListener("mousedown", function (e) { if (e.target === overlay) close(); });
    overlay.querySelector("#ri-close").addEventListener("click", close);
    document.addEventListener("keydown", onKey);
    overlay.querySelector("#ri-form").addEventListener("submit", submit);
    overlay.querySelector("#ri-name").focus();
  }

  function showError(msg) {
    var e = document.getElementById("ri-error");
    e.textContent = msg;
    e.hidden = !msg;
  }

  function submit(ev) {
    ev.preventDefault();
    var form = ev.target;
    var d = {};
    new FormData(form).forEach(function (v, k) { d[k] = String(v).trim(); });

    if (!d.name) return fail("Please enter your name.", "ri-name");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email || "")) return fail("Please enter a valid email address.", "ri-email");
    if ((d.phone || "").replace(/\D/g, "").length < 7) return fail("Please enter a valid phone number.", "ri-phone");
    if (d._gotcha) return done(); // bot
    showError("");

    var btn = document.getElementById("ri-submit");
    btn.disabled = true;
    btn.textContent = "Sending…";
    var payload = {
      _subject: "Register interest: " + (d.release || "Upcoming release"),
      release: d.release,
      name: d.name,
      email: d.email,
      phone: d.phone,
      location: d.location,
      vehicle: d.vehicle,
      message: d.message,
      updates: d.updates === "yes" ? "Yes" : "No",
      page: location.href,
      _replyto: d.email,
      _template: "table",
      _captcha: "false"
    };
    fetch("https://formsubmit.co/ajax/" + INBOX, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload)
    })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, j: j }; }); })
      .then(function (res) {
        if (!res.ok || String(res.j.success) !== "true") throw new Error(res.j.message || "not sent");
        done();
      })
      .catch(function () {
        // Could not send from the page: hand over to the visitor's email app.
        mailFallback(d);
      });

    function fail(msg, id) {
      showError(msg);
      document.getElementById(id).focus();
    }
  }

  function mailFallback(d) {
    var lines = [
      "Release: " + (d.release || ""),
      "Name: " + d.name,
      "Email: " + d.email,
      "Phone: " + d.phone,
      "City / State: " + (d.location || ""),
      "Vehicle: " + (d.vehicle || ""),
      "Updates: " + (d.updates === "yes" ? "Yes" : "No"),
      "",
      d.message || ""
    ];
    location.href = "mailto:" + INBOX +
      "?subject=" + encodeURIComponent("Register interest: " + (d.release || "Upcoming release")) +
      "&body=" + encodeURIComponent(lines.join("\n"));
    done(true);
  }

  function done(viaEmail) {
    var body = document.getElementById("ri-body");
    if (!body) return;
    body.innerHTML =
      '<p class="label-mono" style="color:var(--accent)">' + (viaEmail ? "Almost done" : "Received") + "</p>" +
      '<h2 class="display">' + (viaEmail ? "Send the email" : "You're on the list") + "</h2>" +
      '<p class="ri-sub">' + (viaEmail
        ? "Your email app should have opened with your details. Press send to finish registering."
        : "Thanks. We'll be in touch when allocations open.") + "</p>" +
      '<button id="ri-submit" class="label-mono" type="button" style="margin-top:2rem">Close</button>';
    body.querySelector("#ri-submit").addEventListener("click", close);
  }

  // Catch clicks on any "Register interest" mailto link, including ones the
  // page's scripts render after load.
  document.addEventListener("click", function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('a[href^="mailto:"]');
    if (!a) return;
    var isInterest = /interest/i.test(a.textContent) || /interest/i.test(decodeURIComponent(a.getAttribute("href")));
    if (!isInterest) return;
    e.preventDefault();
    e.stopPropagation();
    open(releaseFor(a));
  }, true);
})();
