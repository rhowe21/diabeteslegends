/* Small helpers shared by the app and the tools. No dependencies. */
(function () {
  const SVGNS = "http://www.w3.org/2000/svg";

  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    applyAttrs(el, attrs);
    append(el, kids);
    return el;
  }
  function s(tag, attrs, ...kids) {
    const el = document.createElementNS(SVGNS, tag);
    if (attrs) for (const k in attrs) if (attrs[k] != null) el.setAttribute(k, attrs[k]);
    append(el, kids);
    return el;
  }
  function applyAttrs(el, attrs) {
    if (!attrs) return;
    for (const k in attrs) {
      const v = attrs[k];
      if (v == null || v === false) continue;
      if (k === "class") el.className = v;
      else if (k === "style" && typeof v === "object") Object.assign(el.style, v);
      else if (k.startsWith("on") && typeof v === "function") el.addEventListener(k.slice(2), v);
      else if (k === "html") el.innerHTML = v;
      else if (k in el && typeof v !== "string") el[k] = v;
      else el.setAttribute(k, v);
    }
  }
  function append(el, kids) {
    for (const k of kids.flat(Infinity)) {
      if (k == null || k === false) continue;
      el.appendChild(k instanceof Node ? k : document.createTextNode(String(k)));
    }
  }

  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ease = t => 1 - Math.pow(1 - t, 3);

  // Tween any numeric "slot" on an object; calls draw(value) each frame.
  function tweenSlot(holder, key, to, draw, dur = 650) {
    holder._tw = holder._tw || {};
    holder._val = holder._val || {};
    const from = holder._val[key] == null ? (holder._start ?? 0) : holder._val[key];
    if (holder._tw[key]) cancelAnimationFrame(holder._tw[key]);
    if (reduced || from === to) { holder._val[key] = to; draw(to); return; }
    const t0 = performance.now();
    const step = now => {
      const p = Math.max(0, Math.min(1, (now - t0) / dur));
      const v = from + (to - from) * ease(p);
      holder._val[key] = v;
      draw(v);
      if (p < 1) holder._tw[key] = requestAnimationFrame(step);
    };
    holder._tw[key] = requestAnimationFrame(step);
  }
  // Tween several SVG attributes on one element.
  function animAttrs(el, attrs, dur) {
    for (const a in attrs) tweenSlot(el, a, attrs[a], v => el.setAttribute(a, v), dur);
  }
  function countTo(el, to, fmt, dur) {
    tweenSlot(el, "n", to, v => { el.textContent = fmt(v); }, dur);
  }

  const money = (n, dec = 0) => {
    const neg = n < 0;
    const str = Math.abs(n).toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec });
    return (neg ? "−$" : "$") + str;
  };
  const moneyShort = n => {
    const a = Math.abs(n), neg = n < 0 ? "−" : "";
    if (a >= 1e6) return neg + "$" + (a / 1e6).toFixed(a >= 1e7 ? 1 : 2).replace(/\.0+$/, "") + "M";
    if (a >= 1e3) return neg + "$" + (a / 1e3).toFixed(a >= 1e5 ? 0 : 1).replace(/\.0$/, "") + "k";
    return neg + "$" + Math.round(a);
  };
  const pct = (n, dec = 1) => (isFinite(n) ? (n * 100).toFixed(dec) + "%" : "—");
  const num = v => { const n = parseFloat(String(v).replace(/[$,%\s]/g, "")); return isNaN(n) ? 0 : n; };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  // localStorage wrapper (everything stays on the user's device)
  const PFX = "ksb:";
  const store = {
    get(k, d) { try { const v = localStorage.getItem(PFX + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem(PFX + k, JSON.stringify(v)); } catch {} },
    del(k) { try { localStorage.removeItem(PFX + k); } catch {} },
    keys() { const out = []; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith(PFX)) out.push(k.slice(PFX.length)); } } catch {} return out; }
  };

  // Labeled numeric input bound to a state object
  function field(label, state, key, opts = {}, onChange) {
    const id = "f" + Math.random().toString(36).slice(2, 8);
    const input = h("input", {
      id, type: opts.type || "text", inputmode: opts.type === "range" ? null : "decimal",
      min: opts.min, max: opts.max, step: opts.step,
      class: opts.type === "range" ? "range" : "num"
    });
    input.value = state[key];
    const out = opts.type === "range" ? h("output", { for: id }, opts.fmt ? opts.fmt(state[key]) : state[key]) : null;
    input.addEventListener("input", () => {
      state[key] = opts.raw ? input.value : num(input.value);
      if (out) out.textContent = opts.fmt ? opts.fmt(state[key]) : state[key];
      onChange && onChange();
    });
    return h("label", { class: "field" + (opts.type === "range" ? " field-range" : ""), for: id },
      h("span", { class: "field-label" }, label, opts.hint ? h("small", null, opts.hint) : null),
      h("span", { class: "field-input" }, opts.prefix ? h("i", null, opts.prefix) : null, input, opts.suffix ? h("i", null, opts.suffix) : null, out));
  }

  function copyText(text, btn) {
    const done = () => { if (btn) { const t = btn.textContent; btn.textContent = "Copied ✓"; setTimeout(() => (btn.textContent = t), 1400); } };
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, () => fallback());
    else fallback();
    function fallback() { const ta = h("textarea", { style: { position: "fixed", opacity: 0 } }); ta.value = text; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); done(); } catch {} ta.remove(); }
  }

  function download(name, text, type = "text/markdown") {
    const a = h("a", { href: URL.createObjectURL(new Blob([text], { type })), download: name });
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 0);
  }

  // Reveal-on-scroll
  const io = "IntersectionObserver" in window ? new IntersectionObserver(es => {
    es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -8% 0px" }) : null;
  function reveal(root) {
    root.querySelectorAll(".rv").forEach((el, i) => {
      el.style.setProperty("--d", (i % 8) * 50 + "ms");
      if (io && !reduced) io.observe(el); else el.classList.add("in");
    });
  }

  window.U = { h, s, tweenSlot, animAttrs, countTo, money, moneyShort, pct, num, clamp, store, field, copyText, download, reveal, reduced };
})();
