// Renders content.js into the page. You normally never need to edit this file.
// Everything is inserted as plain text (never as HTML), so nothing typed in content.js can inject code.
(function () {
  var S = window.SITE || {};
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function fill(id, items, make) {
    var box = document.getElementById(id);
    (items || []).forEach(function (it) { box.appendChild(make(it)); });
    return box;
  }
  function card(title, text) {
    var c = el("div", "card");
    c.appendChild(el("h3", null, title));
    c.appendChild(el("p", null, text));
    return c;
  }
  // Only allow local images or http(s) links; anything else (e.g. "javascript:") is ignored.
  function safeUrl(u, allowRelative) {
    if (!u) return "";
    if (/^https:\/\//i.test(u) || /^mailto:/i.test(u)) return u;
    if (allowRelative && /^[\w\-./]+$/.test(u) && u.indexOf("..") < 0) return u;
    return "";
  }

  document.querySelectorAll("[data-k]").forEach(function (n) { n.textContent = S[n.dataset.k] || ""; });
  document.getElementById("year").textContent = new Date().getFullYear();

  var av = document.getElementById("avatar"), photo = safeUrl(S.photo, true);
  if (photo) { var img = el("img"); img.src = photo; img.alt = S.name || ""; av.appendChild(img); }
  else av.textContent = S.initials || "";

  fill("stats", S.stats, function (s) { var d = el("div", "stat"); d.appendChild(el("b", null, s.value)); d.appendChild(el("span", null, s.label)); return d; });
  fill("pains", S.painPoints, function (p) { return el("li", null, p); });
  fill("services-list", S.services, function (s) {
    var c = card(s.title, s.text), t = el("div", "tags");
    (s.tags || []).forEach(function (x) { t.appendChild(el("span", x === "Team-supported" ? "tag team" : "tag", x)); });
    c.appendChild(t); return c;
  });
  fill("steps", S.howIWork, function (s) { return card(s.title, s.text); });
  fill("privacy-list", S.privacy, function (s) { return card(s.title, s.text); });
  fill("exp-list", S.experience, function (x) {
    var c = el("div", "card");
    c.appendChild(el("h3", null, x.client));
    c.appendChild(el("div", "role", x.role));
    var ul = el("ul"); (x.points || []).forEach(function (p) { ul.appendChild(el("li", null, p)); });
    c.appendChild(ul); return c;
  });
  fill("samples", S.samples, function (x) {
    var c = el("div", "card sample"), th = el("div", "thumb"), src = safeUrl(x.image, true);
    if (src) {
      var i = el("img"); i.src = src; i.alt = x.title; i.loading = "lazy";
      var link = safeUrl(x.link, true) || src;
      var a = el("a"); a.href = link; a.target = "_blank"; a.rel = "noopener"; a.title = x.link ? "Open" : "Open full size";
      a.appendChild(i); th.appendChild(a);
    } else th.textContent = "Redacted preview coming soon";
    c.appendChild(th);
    c.appendChild(el("span", "badge", x.badge || "Client data removed"));
    c.appendChild(el("h3", null, x.title));
    c.appendChild(el("p", null, x.text));
    return c;
  });
  if (!(S.samples || []).length) document.getElementById("work").hidden = true;
  if ((S.testimonials || []).length) {
    document.getElementById("testimonials").hidden = false;
    fill("testimonial-list", S.testimonials, function (t) {
      var c = el("blockquote", "card"); c.appendChild(el("p", null, "“" + t.quote + "”")); c.appendChild(el("footer", null, "— " + t.by)); return c;
    });
  }
  fill("tool-list", S.tools, function (t) { return el("span", null, t); });
  fill("cred-list", S.credentials, function (t) { return el("span", null, t); });
  fill("industry-list", S.industries, function (t) { return el("span", null, t); });
  fill("faq-list", S.faq, function (f) {
    var d = el("details"); d.appendChild(el("summary", null, f.q)); d.appendChild(el("p", null, f.a)); return d;
  });

  var book = safeUrl(S.bookingLink);  // no booking link yet → buttons jump to the contact form
  document.querySelectorAll(".js-book").forEach(function (a) {
    if (!book) { a.href = "#contact-form"; return; }
    a.href = book; a.target = "_blank"; a.rel = "noopener noreferrer";
  });
  var lb = document.getElementById("li-btn"), li = safeUrl(S.linkedin); if (li) lb.href = li; else lb.hidden = true;

  // Some browsers' strict tracking protection blocks embedded Google Forms, so every form gets a plain link too.
  function fallback(url, text) {
    var p = el("p", "form-fallback"), a = el("a", null, text);
    a.href = url + "?hl=en"; a.target = "_blank"; a.rel = "noopener noreferrer"; p.appendChild(a); return p;
  }

  // Contact form posts straight to Formspree, which emails you. Only a Formspree address is accepted.
  var form = document.getElementById("contact-form"), ep = S.formEndpoint || "";
  // Google Form (if set) replaces the built-in form. Only docs.google.com/forms or forms.gle links are accepted.
  var gm = (S.googleForm || "").match(/^https:\/\/(docs\.google\.com\/forms\/d\/e\/[\w-]+\/viewform|forms\.gle\/[\w-]+)/);
  if (gm) {
    var gf = gm[0];
    if (gf.indexOf("docs.google.com") > -1) {
      // hl=en: Google's own labels in English for every visitor
      var fr = el("iframe"); fr.src = gf + "?embedded=true&hl=en"; fr.title = "Contact form"; fr.loading = "lazy";
      fr.className = "gform"; form.replaceWith(fr);
      fr.insertAdjacentElement("afterend", fallback(gf, "Form not loading? Open the contact form in a new tab"));
    } else {  // short forms.gle links can't be embedded → show a button instead
      var box = el("div", "gform-link"), b = el("a", "btn", "Open the contact form");
      b.href = gf; b.target = "_blank"; b.rel = "noopener noreferrer"; box.appendChild(b); form.replaceWith(box);
    }
  } else if (/^https:\/\/formspree\.io\/f\/[A-Za-z0-9]+$/.test(ep)) {
    form.action = ep;
  } else {
    form.addEventListener("submit", function (e) { e.preventDefault(); });
    document.getElementById("send-btn").disabled = true;
    document.getElementById("form-note").textContent = "Contact form not connected yet. Please use the booking button for now.";
  }

  // Leadfeeder company identification: loads only when an ID is set; discloses itself in the footer.
  var lf = S.leadfeederId || "";
  if (/^[A-Za-z0-9]{8,40}$/.test(lf)) {
    window.ldfdr = window.ldfdr || function () { (window.ldfdr._q = window.ldfdr._q || []).push([].slice.call(arguments)); };
    var ls = document.createElement("script"); ls.async = true; ls.src = "https://sc.lfeeder.com/lftracker_v1_" + lf + ".js";
    document.head.appendChild(ls);
    var note = el("div", null, "This site uses Leadfeeder to see which companies visit (business-level only).");
    note.style.marginTop = "6px"; document.querySelector("footer.site .wrap").appendChild(note);
  }

  // Lead magnet: slide-in after 50% scroll or exit intent; a closed offer stays hidden for 7 days.
  var LM = S.leadMagnet || {}, lmUrl = ((LM.form || "").match(/^https:\/\/docs\.google\.com\/forms\/d\/e\/[\w-]+\/viewform/) || [])[0];
  if (lmUrl) {
    var box2 = document.getElementById("lm"), dlg = document.getElementById("lm-dialog"), KEY = "lm-dismissed";
    document.getElementById("lm-title").textContent = LM.title || "";
    document.getElementById("lm-text").textContent = LM.text || "";
    document.getElementById("lm-open").textContent = LM.button || "Get it free";
    document.getElementById("lm-dlg-title").textContent = LM.title || "";
    var recent = function () { try { return Date.now() - (+localStorage.getItem(KEY) || 0) < 7 * 864e5; } catch (e) { return false; } };
    var remember = function () { try { localStorage.setItem(KEY, Date.now()); } catch (e) {} };
    var shown = false, show = function () { if (shown || recent()) return; shown = true; box2.hidden = false; };
    var open = function (e) {
      if (e) e.preventDefault();
      if (!dlg.querySelector("iframe")) {
        var f = el("iframe"); f.src = lmUrl + "?embedded=true&hl=en"; f.title = LM.title || "Free playbook"; dlg.appendChild(f);
        var fb = fallback(lmUrl, "Form not loading? Open it in a new tab"); dlg.appendChild(fb);
        // The form's first load is the form itself; the next load is Google's thank-you page = signed up.
        var loads = 0, pdf = safeUrl(LM.pdf, true);
        f.addEventListener("load", function () {
          if (++loads < 2 || !pdf || dlg.querySelector(".lm-done")) return;
          var d = el("div", "lm-done"); d.appendChild(el("strong", null, "You're in! Your playbook is ready."));
          var dl = el("a", "btn", "Download your playbook (PDF)"); dl.href = pdf; dl.target = "_blank"; dl.rel = "noopener"; dl.setAttribute("download", "");
          d.appendChild(dl); f.replaceWith(d); fb.remove();
        });
      }
      box2.hidden = true; remember();
      if (dlg.showModal) dlg.showModal(); else window.open(lmUrl + "?hl=en", "_blank", "noopener");
    };
    document.querySelectorAll(".js-lm").forEach(function (a) { a.hidden = false; a.addEventListener("click", open); });
    document.getElementById("lm-close").addEventListener("click", function () { box2.hidden = true; remember(); });
    document.getElementById("lm-dlg-close").addEventListener("click", function () { dlg.close(); });
    addEventListener("scroll", function () {
      if (scrollY + innerHeight >= document.documentElement.scrollHeight * 0.5) show();
    }, { passive: true });
    document.addEventListener("mouseout", function (e) { if (!e.relatedTarget && e.clientY <= 0) show(); });
  }
})();
