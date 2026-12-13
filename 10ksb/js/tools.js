/* Interactive, animated study tools. Each tool renders into a container
   and saves its inputs locally so people can come back to them. */
(function () {
  const { h, s, animAttrs, countTo, money, moneyShort, pct, num, clamp, store, field, copyText, tweenSlot } = U;
  const T = {};

  function persisted(id, defaults) {
    const saved = store.get("tool:" + id, null);
    const st = Object.assign({}, defaults, saved || {});
    st.save = () => { const c = Object.assign({}, st); delete c.save; store.set("tool:" + id, c); };
    return st;
  }
  const grid = (...kids) => h("div", { class: "tool-grid" }, ...kids);
  const inputs = (...kids) => h("div", { class: "tool-inputs" }, ...kids);
  const stage = (...kids) => h("div", { class: "tool-stage" }, ...kids);
  const note = (t, cls = "") => h("p", { class: "tool-note " + cls }, t);
  const readout = (label, el, sub) => h("div", { class: "readout" }, h("span", null, label), el, sub ? h("small", null, sub) : null);

  /* ---------------------------------------------------------------
     Growth Factors Compass: Management / Market / Money
  ---------------------------------------------------------------- */
  T.growth = root => {
    const st = persisted("growth", { mgmt: 6, market: 7, money: 4 });
    const W = 320, cx = 160, cy = 178, R = 120;
    const axes = [["mgmt", "Management", -90], ["market", "Market", 30], ["money", "Money", 150]];
    const pt = (a, r) => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)];
    const svg = s("svg", { viewBox: `0 0 ${W} 320`, class: "chart", role: "img", "aria-label": "Growth factor triangle" });
    [0.25, 0.5, 0.75, 1].forEach(f => svg.appendChild(s("polygon", { class: "grid-line", points: axes.map(a => pt(a[2], R * f).join(",")).join(" ") })));
    axes.forEach(a => { const [x, y] = pt(a[2], R); svg.appendChild(s("line", { class: "grid-line", x1: cx, y1: cy, x2: x, y2: y })); const [lx, ly] = pt(a[2], R + 22); svg.appendChild(s("text", { x: lx, y: ly + 4, "text-anchor": "middle", class: "axis-label" }, a[1])); });
    const poly = s("polygon", { class: "radar-shape" });
    svg.appendChild(poly);
    const dots = axes.map(() => { const c = s("circle", { r: 6, class: "radar-dot" }); svg.appendChild(c); return c; });
    const holder = {};
    const weakest = h("div", { class: "callout" });
    const advice = {
      mgmt: "Management is your bottleneck. Before you push growth, invest in leadership, clear roles and systems (Modules 4, 5 and 7).",
      market: "Market is your bottleneck. Validate demand, sharpen your customer persona and buyer's journey (Modules 2 and 6).",
      money: "Money is your bottleneck. Get clean financials, know your break-even and become bankable (Workshop, Modules 3 and 8)."
    };
    function draw() {
      const vals = axes.map(a => st[a[0]]);
      axes.forEach((a, i) => tweenSlot(holder, a[0], vals[i], () => {
        const pts = axes.map(b => pt(b[2], R * (holder._val[b[0]] ?? 0) / 10));
        poly.setAttribute("points", pts.map(p => p.join(",")).join(" "));
        pts.forEach((p, j) => { dots[j].setAttribute("cx", p[0]); dots[j].setAttribute("cy", p[1]); });
      }));
      const min = axes.reduce((m, a) => (st[a[0]] < st[m[0]] ? a : m));
      weakest.innerHTML = "";
      weakest.append(h("strong", null, "Weakest factor: " + min[1]), h("p", null, advice[min[0]]));
      st.save();
    }
    const opp = store.get("apply:m2-opp", "");
    const ta = h("textarea", { rows: 3, placeholder: "e.g. Expand into public-sector contracts for mid-size cities across the state…" });
    ta.value = opp;
    ta.addEventListener("input", () => store.set("apply:m2-opp", ta.value));
    const p1 = () => `You are a business growth strategist. My client's current opportunity statement is: "${ta.value || "[my opportunity statement]"}". Identify 3 problems with this opportunity statement.`;
    const p2 = () => `You are an expert copywriter. Rewrite this statement in 10 words or less: "${ta.value || "[my opportunity statement]"}"`;
    const b1 = h("button", { class: "btn btn-ghost", onclick: e => copyText(p1(), e.target) }, "Copy “find 3 problems” prompt");
    const b2 = h("button", { class: "btn btn-ghost", onclick: e => copyText(p2(), e.target) }, "Copy “10 words or less” prompt");
    root.append(grid(
      inputs(
        h("h4", null, "Rate each factor today (1–10)"),
        field("Management", st, "mgmt", { type: "range", min: 1, max: 10, step: 1 }, draw),
        field("Market", st, "market", { type: "range", min: 1, max: 10, step: 1 }, draw),
        field("Money", st, "money", { type: "range", min: 1, max: 10, step: 1 }, draw),
        weakest
      ),
      stage(svg)
    ), h("div", { class: "tool-sub" },
      h("h4", null, "Your opportunity statement"),
      ta,
      h("div", { class: "btn-row" }, b1, b2),
      note("Paste these prompts into the AI assistant you use to test your statement. What you type here is also saved to your Growth Plan.")
    ));
    draw();
  };

  /* ---------------------------------------------------------------
     P&L Waterfall
  ---------------------------------------------------------------- */
  T.pl = root => {
    const st = persisted("pl", { rev: 100000, cogs: 46000, opex: 40000, below: 4000 });
    const W = 640, H = 300, pad = { l: 8, r: 8, t: 28, b: 54 };
    const svg = s("svg", { viewBox: `0 0 ${W} ${H}`, class: "chart", role: "img", "aria-label": "P&L waterfall chart" });
    const base = s("line", { x1: pad.l, x2: W - pad.r, class: "axis" });
    svg.appendChild(base);
    const steps = [
      ["Revenue", "total", "It's a promise"],
      ["− COGS", "down", "Cost to deliver"],
      ["Gross profit", "total", "Your money"],
      ["− Overhead", "down", "The bills"],
      ["Operating income", "total", "≈ EBITDA"],
      ["− Int / Tax / D&A", "down", ""],
      ["Net profit", "total", "What's left"]
    ];
    const bw = (W - pad.l - pad.r) / steps.length;
    const bars = steps.map((st_, i) => {
      const g = s("g");
      const r = s("rect", { x: pad.l + i * bw + 8, width: bw - 16, y: H - pad.b, height: 0, rx: 4, class: "wf " + st_[1] });
      const v = s("text", { x: pad.l + i * bw + bw / 2, "text-anchor": "middle", class: "wf-val" });
      const l1 = s("text", { x: pad.l + i * bw + bw / 2, y: H - pad.b + 18, "text-anchor": "middle", class: "wf-lab" }, st_[0]);
      const l2 = s("text", { x: pad.l + i * bw + bw / 2, y: H - pad.b + 34, "text-anchor": "middle", class: "wf-sub" }, st_[2]);
      g.append(r, v, l1, l2); svg.appendChild(g);
      return { r, v };
    });
    const gm = h("strong"), om = h("strong"), nm = h("strong");
    const flag = h("div", { class: "callout" });
    function draw() {
      const R = Math.max(1, st.rev);
      const gp = st.rev - st.cogs, oi = gp - st.opex, np = oi - st.below;
      const vals = [
        [0, st.rev], [gp, st.rev], [0, gp], [oi, gp], [0, oi], [np, oi], [0, np]
      ];
      const lo = Math.min(0, ...vals.flat()), hi = Math.max(1, ...vals.flat());
      const y = v => pad.t + (hi - v) / (hi - lo) * (H - pad.t - pad.b);
      base.setAttribute("y1", y(0)); base.setAttribute("y2", y(0));
      const labels = [st.rev, -st.cogs, gp, -st.opex, oi, -st.below, np];
      vals.forEach(([a, b], i) => {
        const top = y(Math.max(a, b)), bot = y(Math.min(a, b));
        animAttrs(bars[i].r, { y: top, height: Math.max(1, bot - top) });
        const neg = (i % 2 === 0) && b < 0;
        bars[i].r.classList.toggle("neg", neg);
        bars[i].v.setAttribute("y", top - 8);
        bars[i].v.textContent = moneyShort(labels[i]) + (i % 2 === 0 && i > 0 ? "  " + pct(labels[i] / R, 0) : "");
      });
      countTo(gm, gp / R, v => pct(v)); countTo(om, oi / R, v => pct(v)); countTo(nm, np / R, v => pct(v));
      const msgs = [];
      if (np < 0) msgs.push("Net profit is negative. You're spending more than you keep.");
      if (gp / R < 0.54) msgs.push("Gross margin is below the 54% example benchmark from the workshop. Check pricing and the cost to deliver.");
      if (oi / R < 0.14) msgs.push("Operating margin is under the 14% example benchmark. Look for expense creep in overhead.");
      flag.innerHTML = "";
      flag.append(h("strong", null, msgs.length ? "What the scoreboard says" : "Looking healthy"), h("p", null, msgs.join(" ") || "Margins meet or beat the example benchmarks. Keep watching your variances each month."));
      st.save();
    }
    root.append(grid(
      inputs(
        field("Revenue / sales", st, "rev", { prefix: "$" }, draw),
        field("COGS / cost of sales", st, "cogs", { prefix: "$", hint: "In services, the labor that delivers the work" }, draw),
        field("Overhead (operating expenses)", st, "opex", { prefix: "$" }, draw),
        field("Interest, taxes, depreciation", st, "below", { prefix: "$" }, draw)
      ),
      stage(svg, h("div", { class: "readouts" },
        readout("Gross margin", gm, "benchmark 54%"),
        readout("Operating margin", om, "benchmark 14%"),
        readout("Net margin", nm, "benchmark 14%")
      ), flag)
    ), note("Benchmarks are the examples given in the workshop. Your industry's will be different. The %s are common-size: each line divided by revenue."));
    draw();
  };

  /* ---------------------------------------------------------------
     Variance Coach
  ---------------------------------------------------------------- */
  T.variance = root => {
    const st = persisted("variance", { metric: "Monthly revenue", base: 24000, goal: 30000, actual: 27500, why: "", act: "" });
    const W = 600, H = 130, L = 30, Rr = 570;
    const svg = s("svg", { viewBox: `0 0 ${W} ${H}`, class: "chart", role: "img", "aria-label": "Baseline, goal and actual on a track" });
    svg.appendChild(s("line", { x1: L, x2: Rr, y1: 70, y2: 70, class: "track" }));
    const fill = s("line", { x1: L, x2: L, y1: 70, y2: 70, class: "track-fill" });
    svg.appendChild(fill);
    const mk = (cls, lab) => { const g = s("g", { class: "marker " + cls }); const c = s("circle", { r: 9, cy: 70 }); const t = s("text", { y: cls === "actual" ? 108 : 42, "text-anchor": "middle" }, lab); const v = s("text", { y: cls === "actual" ? 124 : 26, "text-anchor": "middle", class: "mval" }); g.append(c, t, v); svg.appendChild(g); return { c, t, v }; };
    const mB = mk("baseline", "Baseline"), mG = mk("goal", "Goal"), mA = mk("actual", "Actual");
    const vOut = h("strong"), vPct = h("strong"), chg = h("strong");
    const why = h("textarea", { rows: 2, placeholder: "Why did this happen?" }); why.value = st.why;
    const act = h("textarea", { rows: 2, placeholder: "What will we do about it?" }); act.value = st.act;
    why.oninput = () => { st.why = why.value; st.save(); }; act.oninput = () => { st.act = act.value; st.save(); };
    const outlier = h("div", { class: "callout" }, h("strong", null, "This is an outlier. Explain it and act on it."), why, act);
    function draw() {
      const lo = Math.min(st.base, st.goal, st.actual) * 0.9, hi = Math.max(st.base, st.goal, st.actual) * 1.1 || 1;
      const x = v => L + (v - lo) / (hi - lo || 1) * (Rr - L);
      [[mB, st.base], [mG, st.goal], [mA, st.actual]].forEach(([m, v]) => {
        animAttrs(m.c, { cx: x(v) }); animAttrs(m.t, { x: x(v) }); animAttrs(m.v, { x: x(v) }); m.v.textContent = moneyShort(v);
      });
      animAttrs(fill, { x1: x(Math.min(st.base, st.actual)), x2: x(Math.max(st.base, st.actual)) });
      const variance = st.actual - st.goal, vp = st.goal ? variance / st.goal : 0;
      countTo(vOut, variance, v => money(v)); countTo(vPct, vp, v => pct(v));
      countTo(chg, st.base ? (st.actual - st.base) / st.base : 0, v => pct(v));
      vOut.className = vPct.className = variance >= 0 ? "pos" : "negc";
      outlier.style.display = Math.abs(vp) >= 0.05 ? "" : "none";
      st.save();
    }
    root.append(grid(
      inputs(
        field("What are you measuring?", st, "metric", { raw: true }, () => st.save()),
        field("Baseline (last period)", st, "base", { prefix: "$" }, draw),
        field("Goal", st, "goal", { prefix: "$" }, draw),
        field("Actual", st, "actual", { prefix: "$" }, draw)
      ),
      stage(svg, h("div", { class: "readouts" },
        readout("Variance vs goal", vOut), readout("Variance %", vPct), readout("% change vs baseline", chg, "(new − old) ÷ old")
      ), outlier)
    ));
    draw();
  };

  /* ---------------------------------------------------------------
     Cash Pulse: alive / healthy / dying
  ---------------------------------------------------------------- */
  T.cash = root => {
    const st = persisted("cash", { cin: 42000, cout: 38000, collect: 0, pay: 0 });
    const svg = s("svg", { viewBox: "0 0 320 200", class: "chart gauge", role: "img", "aria-label": "Cash ratio gauge" });
    const cx = 160, cy = 170, R = 130;
    const arc = (a0, a1, cls) => { const p = a => [cx + R * Math.cos(Math.PI * (1 - a)), cy - R * Math.sin(Math.PI * (1 - a))]; const [x0, y0] = p(a0), [x1, y1] = p(a1); svg.appendChild(s("path", { d: `M${x0},${y0} A${R},${R} 0 0 1 ${x1},${y1}`, class: "g-arc " + cls })); };
    // scale 0 → 3 ratio
    arc(0, 1 / 3 - 0.005, "dying"); arc(1 / 3 + 0.005, 0.5 - 0.005, "alive"); arc(0.5 + 0.005, 1, "healthy");
    [["0", 0], ["1:1", 1 / 3], ["1.5", 0.5], ["2:1", 2 / 3], ["3:1", 1]].forEach(([t, a]) => {
      const x = cx + (R + 18) * Math.cos(Math.PI * (1 - a)), y = cy - (R + 18) * Math.sin(Math.PI * (1 - a));
      svg.appendChild(s("text", { x, y: y + 4, "text-anchor": "middle", class: "tick" }, t));
    });
    const needle = s("line", { x1: cx, y1: cy, x2: cx, y2: cy - R + 14, class: "needle" });
    svg.append(needle, s("circle", { cx, cy, r: 8, class: "hub" }));
    const state = h("div", { class: "pulse-state" });
    const ratio = h("strong"), freed = h("strong");
    const holder = {};
    function draw() {
      const extra = st.cin / 30 * st.collect + st.cout / 30 * st.pay;
      const r = st.cout > 0 ? st.cin / st.cout : 3;
      const a = clamp(r / 3, 0, 1);
      tweenSlot(holder, "a", a, v => needle.setAttribute("transform", `rotate(${-90 + v * 180} ${cx} ${cy})`), 900);
      countTo(ratio, r, v => v.toFixed(2) + " : 1");
      countTo(freed, extra, v => money(v));
      const label = r < 1 ? ["Dying", "Less than $1 comes in for every $1 going out. Collect faster and pay slower, now."] :
        r < 1.5 ? ["Alive", "About $1 in for every $1 out. You're surviving. Push toward 2:1."] :
        ["Healthy", r >= 2 ? "$2+ in for every $1 out. Protect the queen." : "More than $1 in for every $1 out. 2:1 is the ideal."];
      state.className = "pulse-state " + label[0].toLowerCase();
      state.innerHTML = ""; state.append(h("b", null, label[0]), h("span", null, label[1]));
      st.save();
    }
    root.append(grid(
      inputs(
        field("Cash in (this month)", st, "cin", { prefix: "$" }, draw),
        field("Cash out (this month)", st, "cout", { prefix: "$" }, draw),
        h("h4", null, "Strategy 1: collect faster, pay slower"),
        field("Collect invoices faster by", st, "collect", { type: "range", min: 0, max: 30, step: 1, fmt: v => v + " days" }, draw),
        field("Pay bills slower by", st, "pay", { type: "range", min: 0, max: 30, step: 1, fmt: v => v + " days" }, draw)
      ),
      stage(svg, state, h("div", { class: "readouts" }, readout("Cash in : cash out", ratio), readout("One-time cash freed up", freed, "from timing changes")))
    ), note("Rough estimate: moving collections or payments by N days frees about N/30 of a month's flow, once. Call the people who owe you, and the people who are current: “Did we do a good job? You can pay online by card.”"));
    draw();
  };

  /* ---------------------------------------------------------------
     Zero Point Runway
  ---------------------------------------------------------------- */
  T.zero = root => {
    const st = persisted("zero", { cash: 120000, payroll: 22000, n: 3, burn: 4000 });
    const W = 600, H = 240, pad = { l: 50, r: 16, t: 16, b: 30 };
    const svg = s("svg", { viewBox: `0 0 ${W} ${H}`, class: "chart", role: "img", "aria-label": "Cash runway chart" });
    const area = s("path", { class: "run-area" }), line = s("path", { class: "run-line" });
    const zl = s("line", { x1: pad.l, x2: W - pad.r, class: "zero-line" }), zt = s("text", { x: W - pad.r, "text-anchor": "end", class: "zero-lab" }, "Zero point");
    const bl = s("line", { x1: pad.l, x2: W - pad.r, class: "axis" });
    const yl = s("text", { x: pad.l - 6, y: pad.t + 10, "text-anchor": "end", class: "tick" });
    const xl = s("text", { x: W - pad.r, y: H - 8, "text-anchor": "end", class: "tick" });
    const dot = s("circle", { r: 7, class: "zero-dot" });
    svg.append(area, line, bl, zl, zt, yl, xl, dot);
    const zp = h("strong"), weeks = h("strong"), when = h("strong");
    const holder = {};
    function draw() {
      const zero = st.cash - st.payroll * st.n;
      const wk = st.burn > 0 ? zero / st.burn : Infinity;
      const span = isFinite(wk) ? Math.max(8, Math.ceil(Math.max(wk, 0) * 1.25)) : 26;
      const top = Math.max(st.cash, 1);
      const x = w => pad.l + w / span * (W - pad.l - pad.r);
      const y = v => pad.t + (top - v) / top * (H - pad.t - pad.b);
      bl.setAttribute("y1", y(0)); bl.setAttribute("y2", y(0));
      animAttrs(zl, { y1: y(Math.max(zero, 0)), y2: y(Math.max(zero, 0)) });
      zt.setAttribute("y", y(Math.max(zero, 0)) - 6);
      yl.textContent = moneyShort(top); xl.textContent = span + " weeks";
      holder._val = Object.assign(holder._val || {}, { p: holder.drawn ? 1 : 0 }); holder.drawn = true;
      tweenSlot(holder, "p", 1, p => {
        const pts = [];
        for (let w = 0; w <= span * p; w += span / 60) pts.push([x(w), y(Math.max(0, st.cash - st.burn * w))]);
        if (!pts.length) return;
        const d = "M" + pts.map(q => q.join(",")).join(" L");
        line.setAttribute("d", d);
        area.setAttribute("d", d + ` L${pts[pts.length - 1][0]},${y(0)} L${pad.l},${y(0)} Z`);
      }, 900);
      if (isFinite(wk) && wk > 0) { dot.style.display = ""; animAttrs(dot, { cx: x(wk), cy: y(Math.max(zero, 0)) }); } else dot.style.display = "none";
      countTo(zp, zero, v => money(v));
      weeks.textContent = !isFinite(wk) ? "∞" : wk <= 0 ? "Now" : wk.toFixed(1);
      const d = new Date(); if (isFinite(wk) && wk > 0) d.setDate(d.getDate() + wk * 7);
      when.textContent = !isFinite(wk) ? "Cash positive" : wk <= 0 ? "You're past it" : d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
      st.save();
    }
    root.append(grid(
      inputs(
        field("Cash in the bank", st, "cash", { prefix: "$" }, draw),
        field("One payroll", st, "payroll", { prefix: "$" }, draw),
        field("Payrolls held in reserve", st, "n", { type: "range", min: 0, max: 6, step: 1, fmt: v => v + (v === 1 ? " payroll" : " payrolls") }, draw),
        field("Net cash burn per week", st, "burn", { prefix: "$", hint: "Cash out minus cash in. Use 0 if cash positive" }, draw)
      ),
      stage(svg, h("div", { class: "readouts" }, readout("Your zero point", zp, "cash − reserve"), readout("Weeks until zero point", weeks), readout("Around", when)))
    ), note("Decide now what you will do when you hit the zero point (cut, collect, draw on the line of credit), so you aren't deciding in a panic."));
    draw();
  };

  /* ---------------------------------------------------------------
     Overhead-absorbing price
  ---------------------------------------------------------------- */
  T.markup = root => {
    const st = persisted("markup", { labor: 500, materials: 500, markup: 1.33, overhead: 20000, jobs: 80 });
    const bar = h("div", { class: "stack" });
    const segs = ["cost", "oh", "profit"].map(c => { const d = h("div", { class: "seg " + c }, h("span")); bar.appendChild(d); return d; });
    const price = h("strong", { class: "big" }), ohj = h("strong"), prof = h("strong"), need = h("strong");
    const warn = h("div", { class: "callout" });
    function draw() {
      const cost = st.labor + st.materials, p = cost * st.markup, ohPer = st.jobs ? st.overhead / st.jobs : 0, profit = p - cost - ohPer;
      const total = Math.max(p, cost + ohPer, 1);
      const parts = [cost, Math.min(ohPer, Math.max(p - cost, 0)), Math.max(profit, 0)];
      const labels = ["Direct cost " + money(cost), "Overhead share " + money(ohPer), "Profit " + money(Math.max(profit, 0))];
      segs.forEach((sg, i) => { sg.style.flexGrow = parts[i] / total; sg.firstChild.textContent = parts[i] / total > 0.24 ? labels[i] : ""; sg.title = labels[i]; });
      countTo(price, p, v => money(v)); countTo(ohj, ohPer, v => money(v)); countTo(prof, profit, v => money(v));
      const min = cost ? (cost + ohPer) / cost : 0;
      countTo(need, min, v => "× " + v.toFixed(2));
      prof.className = profit < 0 ? "negc" : "pos";
      warn.innerHTML = "";
      warn.append(profit < 0
        ? h("p", null, h("b", null, "This job doesn't cover its overhead. "), "You're using profit from other work to pay your bills. Raise the markup to at least × " + min.toFixed(2) + " to break even on this job.")
        : h("p", null, h("b", null, "Overhead covered. "), "This job pays its share of overhead and still makes a profit."));
      st.save();
    }
    root.append(grid(
      inputs(
        field("Labor", st, "labor", { prefix: "$" }, draw),
        field("Materials", st, "materials", { prefix: "$" }, draw),
        field("Markup", st, "markup", { type: "range", min: 1, max: 2.5, step: 0.01, fmt: v => "× " + Number(v).toFixed(2) }, draw),
        field("Annual overhead", st, "overhead", { prefix: "$" }, draw),
        field("Jobs per year", st, "jobs", {}, draw)
      ),
      stage(h("div", { class: "price-head" }, h("span", null, "Price to client"), price), bar,
        h("div", { class: "stack-key" }, h("span", null, h("i", { class: "cost" }), "Direct cost"), h("span", null, h("i", { class: "oh" }), "Overhead share"), h("span", null, h("i", { class: "profit" }), "Profit")),
        h("div", { class: "readouts" }, readout("Overhead per job", ohj), readout("Profit on this job", prof), readout("Break-even markup", need)), warn)
    ), note("Workshop example: $500 labor + $500 materials = $1,000 × 1.33 = $1,330. Get your overhead paid for. Don't use your profits to pay for overhead."));
    draw();
  };

  /* ---------------------------------------------------------------
     Break-even chart
  ---------------------------------------------------------------- */
  T.breakeven = root => {
    const st = persisted("breakeven", { fixed: 30000, price: 150, variable: 60, unit: "billable hour" });
    const W = 600, H = 280, pad = { l: 56, r: 16, t: 16, b: 36 };
    const svg = s("svg", { viewBox: `0 0 ${W} ${H}`, class: "chart", role: "img", "aria-label": "Break-even chart" });
    const loss = s("path", { class: "be-loss" }), gain = s("path", { class: "be-gain" });
    const revL = s("line", { class: "be-rev" }), costL = s("line", { class: "be-cost" }), fixL = s("line", { class: "be-fixed" });
    const pt = s("circle", { r: 8, class: "be-pt" }), ptl = s("text", { class: "be-lab", "text-anchor": "middle" });
    const ax = s("line", { x1: pad.l, x2: W - pad.r, y1: H - pad.b, y2: H - pad.b, class: "axis" });
    const xl = s("text", { x: W - pad.r, y: H - 10, "text-anchor": "end", class: "tick" }), yl = s("text", { x: pad.l - 6, y: pad.t + 10, "text-anchor": "end", class: "tick" });
    const legend = s("g", { transform: `translate(${pad.l + 10},${pad.t + 6})` },
      s("rect", { width: 12, height: 3, y: 4, class: "lg-rev" }), s("text", { x: 18, y: 9, class: "tick" }, "Revenue"),
      s("rect", { width: 12, height: 3, y: 22, class: "lg-cost" }), s("text", { x: 18, y: 27, class: "tick" }, "Total cost"));
    svg.append(loss, gain, fixL, costL, revL, ax, pt, ptl, xl, yl, legend);
    const units = h("strong", { class: "big" }), rev = h("strong"), cm = h("strong");
    const msg = h("div", { class: "callout" });
    function draw() {
      const c = st.price - st.variable;
      const be = c > 0 ? st.fixed / c : Infinity;
      const maxU = isFinite(be) ? Math.max(be * 2, 10) : 100;
      const maxY = Math.max(st.price * maxU, st.fixed + st.variable * maxU, 1);
      const x = u => pad.l + u / maxU * (W - pad.l - pad.r), y = v => H - pad.b - v / maxY * (H - pad.t - pad.b);
      animAttrs(revL, { x1: x(0), y1: y(0), x2: x(maxU), y2: y(st.price * maxU) });
      animAttrs(costL, { x1: x(0), y1: y(st.fixed), x2: x(maxU), y2: y(st.fixed + st.variable * maxU) });
      animAttrs(fixL, { x1: x(0), y1: y(st.fixed), x2: x(maxU), y2: y(st.fixed) });
      if (isFinite(be)) {
        const bx = x(be), by = y(st.price * be);
        loss.setAttribute("d", `M${x(0)},${y(0)} L${bx},${by} L${x(0)},${y(st.fixed)} Z`);
        gain.setAttribute("d", `M${bx},${by} L${x(maxU)},${y(st.price * maxU)} L${x(maxU)},${y(st.fixed + st.variable * maxU)} Z`);
        animAttrs(pt, { cx: bx, cy: by }); animAttrs(ptl, { x: bx, y: by - 16 });
        ptl.textContent = "Break-even"; pt.style.display = "";
      } else { loss.setAttribute("d", ""); gain.setAttribute("d", ""); pt.style.display = "none"; ptl.textContent = ""; }
      xl.textContent = Math.round(maxU).toLocaleString() + " " + st.unit + "s"; yl.textContent = moneyShort(maxY);
      units.textContent = isFinite(be) ? Math.ceil(be).toLocaleString() : "Never";
      countTo(rev, isFinite(be) ? be * st.price : 0, v => money(v));
      countTo(cm, st.price ? c / st.price : 0, v => pct(v));
      msg.innerHTML = "";
      msg.append(h("p", null, c <= 0 ? "Each sale costs more than it brings in, so you can never break even. Raise the price or cut the variable cost." :
        `Sell ${Math.ceil(be).toLocaleString()} ${st.unit}s a month to cover ${money(st.fixed)} in fixed costs. Every ${st.unit} after that adds ${money(c)} of profit.`));
      st.save();
    }
    root.append(grid(
      inputs(
        field("Fixed costs per month", st, "fixed", { prefix: "$" }, draw),
        field("Price per unit", st, "price", { prefix: "$" }, draw),
        field("Variable cost per unit", st, "variable", { prefix: "$" }, draw),
        field("What's a unit?", st, "unit", { raw: true }, draw)
      ),
      stage(svg, h("div", { class: "readouts" }, readout("Units to break even", units, "per month"), readout("Break-even revenue", rev), readout("Contribution margin", cm)), msg)
    ));
    draw();
  };

  /* ---------------------------------------------------------------
     Seasonality heatmap
  ---------------------------------------------------------------- */
  T.season = root => {
    const sample = "2021, 18, 17, 22, 25, 27, 24, 20, 21, 26, 28, 30, 35\n2022, 21, 19, 25, 26, 30, 27, 22, 24, 29, 31, 33, 39\n2023, 24, 22, 27, 30, 33, 29, 25, 27, 31, 34, 36, 41";
    const st = persisted("season", { csv: sample });
    const M = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const ta = h("textarea", { rows: 6, class: "mono", spellcheck: false }); ta.value = st.csv;
    const wrap = h("div", { class: "heat" });
    const ins = h("div", { class: "callout" });
    function parse() {
      return ta.value.trim().split(/\n+/).map(line => line.split(/[,\t;]+/).map(x => x.trim()).filter(Boolean)).filter(r => r.length >= 13)
        .map(r => ({ label: r[0], vals: r.slice(1, 13).map(num) }));
    }
    function draw() {
      st.csv = ta.value; st.save();
      const rows = parse();
      wrap.innerHTML = "";
      if (!rows.length) { wrap.append(note("Add one row per year: the year, then 12 monthly numbers separated by commas.")); return; }
      wrap.append(h("div", { class: "heat-row head" }, h("span"), M.map(m => h("span", null, m)), h("span", null, "Total")));
      rows.forEach((r, ri) => {
        const mn = Math.min(...r.vals), mx = Math.max(...r.vals), tot = r.vals.reduce((a, b) => a + b, 0);
        wrap.append(h("div", { class: "heat-row" }, h("span", { class: "yr" }, r.label),
          r.vals.map((v, i) => {
            const t = (v - mn) / (mx - mn || 1);
            const cell = h("span", { class: "cell" + (v === mn ? " lo" : v === mx ? " hi" : ""), style: { "--t": t.toFixed(3), "--i": ri * 12 + i }, title: `${M[i]} ${r.label}: ${v}` }, v.toLocaleString());
            if (ri > 0) { const prev = rows[ri - 1].vals[i]; cell.title += prev ? ` (${pct((v - prev) / prev)} vs prior year)` : ""; }
            return cell;
          }), h("span", { class: "tot" }, tot.toLocaleString())));
      });
      // insights
      const share = M.map((_, i) => rows.reduce((a, r) => a + r.vals[i] / (r.vals.reduce((x, y) => x + y, 0) || 1), 0) / rows.length);
      const lo = share.indexOf(Math.min(...share)), hi = share.indexOf(Math.max(...share));
      let growth = "";
      if (rows.length > 1) {
        const f = rows[0].vals.reduce((a, b) => a + b, 0), l = rows[rows.length - 1].vals.reduce((a, b) => a + b, 0);
        const yrs = rows.length - 1, cagr = f > 0 ? Math.pow(l / f, 1 / yrs) - 1 : 0;
        growth = ` Average yearly growth across ${rows.length} years is ${pct(cagr)}.`;
      }
      ins.innerHTML = "";
      ins.append(h("strong", null, "Pattern"), h("p", null, `${M[hi]} is usually your strongest month (${pct(share[hi])} of the year) and ${M[lo]} your weakest (${pct(share[lo])}).${growth} Build cash reserves before ${M[lo]}.`));
      requestAnimationFrame(() => wrap.classList.add("go"));
    }
    ta.addEventListener("input", draw);
    root.append(h("div", { class: "tool-sub" },
      h("h4", null, "Monthly revenue by year"),
      note("One row per year: the year, then Jan–Dec. You can paste straight from a spreadsheet. Each year's lowest month is red and highest is green."),
      ta, h("div", { class: "btn-row" }, h("button", { class: "btn btn-ghost", onclick: () => { ta.value = sample; draw(); } }, "Load sample data"))),
      h("div", { class: "heat-scroll" }, wrap), ins);
    draw();
  };

  /* ---------------------------------------------------------------
     Balance sheet scale + ratios
  ---------------------------------------------------------------- */
  T.ratios = root => {
    const st = persisted("ratios", { cash: 60000, ar: 90000, inv: 10000, oca: 5000, fixed: 40000, cl: 70000, ltd: 50000 });
    const W = 420, H = 300, pad = 30;
    const svg = s("svg", { viewBox: `0 0 ${W} ${H}`, class: "chart", role: "img", "aria-label": "Assets versus liabilities and equity" });
    const colA = s("g"), colB = s("g");
    svg.append(colA, colB);
    const aParts = [["cash", "Cash"], ["ar", "AR"], ["inv", "Inventory"], ["oca", "Other current"], ["fixed", "Fixed assets"]];
    const bParts = [["cl", "Current liabilities"], ["ltd", "Long-term debt"], ["eq", "Equity"]];
    const mk = (g, parts, x, kind) => parts.map((p, i) => { const r = s("rect", { x, width: 150, y: H - pad, height: 0, class: `bs ${kind}${i}` }); const t = s("text", { x: x + 75, "text-anchor": "middle", class: "bs-lab" }); g.append(r, t); return { r, t, p }; });
    const ra = mk(colA, aParts, 40, "a"), rb = mk(colB, bParts, 230, "b");
    svg.append(s("text", { x: 115, y: H - 8, "text-anchor": "middle", class: "axis-label" }, "Assets"),
      s("text", { x: 210, y: H / 2, "text-anchor": "middle", class: "eq-sign" }, "="),
      s("text", { x: 305, y: H - 8, "text-anchor": "middle", class: "axis-label" }, "Liabilities + Equity"));
    const lev = h("strong"), cur = h("strong"), qk = h("strong"), eqo = h("strong");
    const tips = h("div", { class: "callout" });
    function draw() {
      const assets = st.cash + st.ar + st.inv + st.oca + st.fixed;
      const ca = st.cash + st.ar + st.inv + st.oca;
      const liab = st.cl + st.ltd, eq = assets - liab;
      const vals = Object.assign({}, st, { eq: Math.max(eq, 0) });
      const top = Math.max(assets, liab, 1);
      const sc = v => v / top * (H - pad - 20);
      [[ra, aParts], [rb, bParts]].forEach(([rs]) => {
        let y = H - pad - 6;
        rs.forEach(o => { const hgt = sc(vals[o.p[0]]); y -= hgt; animAttrs(o.r, { y, height: Math.max(hgt, 0) }); o.t.setAttribute("y", y + hgt / 2 + 4); o.t.textContent = hgt > 22 ? o.p[1] + " " + moneyShort(vals[o.p[0]]) : ""; });
      });
      const L = eq > 0 ? liab / eq : Infinity, C = st.cl ? ca / st.cl : Infinity, Q = st.cl ? (ca - st.inv) / st.cl : Infinity;
      lev.textContent = isFinite(L) ? L.toFixed(2) + "×" : "n/a"; lev.className = L < 3 ? "pos" : "negc";
      cur.textContent = isFinite(C) ? C.toFixed(2) : "∞"; cur.className = C >= 1 ? "pos" : "negc";
      qk.textContent = isFinite(Q) ? Q.toFixed(2) : "∞"; qk.className = Q >= 1 ? "pos" : "negc";
      countTo(eqo, eq, v => money(v)); eqo.className = eq >= 0 ? "" : "negc";
      const t = [];
      if (eq <= 0) t.push("Equity is negative: you owe more than you own. That's common for young companies but a red flag for lenders.");
      else if (L >= 3) t.push("Leverage is 3× or more. Lenders want to see it under 3.");
      if (C < 1) t.push("Current ratio under 1 means you can't cover the next 12 months of obligations with current assets.");
      if (Q < 1 && C >= 1) t.push("Your quick ratio relies on inventory. Without it you'd fall short.");
      tips.innerHTML = ""; tips.append(h("strong", null, t.length ? "Watch out" : "Solid footing"), h("p", null, t.join(" ") || "Leverage is under 3×, and you can cover short-term obligations even without inventory."));
      st.save();
    }
    root.append(grid(
      inputs(
        h("h4", null, "Assets (what you own)"),
        field("Cash", st, "cash", { prefix: "$" }, draw), field("Accounts receivable", st, "ar", { prefix: "$" }, draw),
        field("Inventory", st, "inv", { prefix: "$" }, draw), field("Other current assets", st, "oca", { prefix: "$" }, draw),
        field("Fixed assets (net)", st, "fixed", { prefix: "$" }, draw),
        h("h4", null, "Liabilities (what you owe)"),
        field("Current liabilities", st, "cl", { prefix: "$", hint: "Due within 12 months" }, draw),
        field("Long-term debt", st, "ltd", { prefix: "$", hint: "Due in more than 12 months" }, draw)
      ),
      stage(svg, h("div", { class: "readouts four" }, readout("Equity", eqo), readout("Leverage", lev, "target < 3.0×"), readout("Current ratio", cur, "≥ 1"), readout("Quick ratio", qk, "≥ 1")), tips)
    ));
    draw();
  };

  /* ---------------------------------------------------------------
     5 C's radar
  ---------------------------------------------------------------- */
  T.credit = root => {
    const C = [
      ["character", "Character", "Pay everything on time, check your credit report, and keep a clean record."],
      ["capital", "Capital", "Show you have your own money in the business: retained earnings and owner investment."],
      ["capacity", "Capacity", "Show that cash flow covers the payments, with clean financials and a realistic forecast."],
      ["collateral", "Collateral", "List what secures the loan. In services, keep AR clean and current."],
      ["conditions", "Conditions", "Explain the loan's purpose, your industry outlook and why now."]
    ];
    const st = persisted("credit", { character: 7, capital: 5, capacity: 6, collateral: 4, conditions: 6 });
    const cx = 170, cy = 165, R = 120;
    const ang = i => -90 + i * 72;
    const pt = (i, r) => [cx + r * Math.cos(ang(i) * Math.PI / 180), cy + r * Math.sin(ang(i) * Math.PI / 180)];
    const svg = s("svg", { viewBox: "0 0 340 330", class: "chart", role: "img", "aria-label": "5 C's of credit radar chart" });
    [0.2, 0.4, 0.6, 0.8, 1].forEach(f => svg.appendChild(s("polygon", { class: "grid-line", points: C.map((_, i) => pt(i, R * f).join(",")).join(" ") })));
    C.forEach((c, i) => { const [x, y] = pt(i, R); svg.appendChild(s("line", { class: "grid-line", x1: cx, y1: cy, x2: x, y2: y })); const [lx, ly] = pt(i, R + 22); svg.appendChild(s("text", { x: lx, y: ly + 4, "text-anchor": "middle", class: "axis-label" }, c[1])); });
    const poly = s("polygon", { class: "radar-shape lender" }); svg.appendChild(poly);
    const holder = {};
    const score = h("strong", { class: "big" }), verdict = h("div", { class: "callout" });
    function draw() {
      C.forEach(c => tweenSlot(holder, c[0], st[c[0]], () => poly.setAttribute("points", C.map((d, i) => pt(i, R * (holder._val[d[0]] ?? 0) / 10).join(",")).join(" "))));
      const avg = C.reduce((a, c) => a + st[c[0]], 0) / 5;
      countTo(score, avg, v => v.toFixed(1) + " / 10");
      const weak = C.reduce((m, c) => (st[c[0]] < st[m[0]] ? c : m));
      verdict.innerHTML = "";
      verdict.append(h("strong", null, (avg >= 7.5 ? "Lender-ready. " : avg >= 5.5 ? "Getting there. " : "Not yet bankable. ") + "Weakest: " + weak[1]), h("p", null, weak[2]));
      st.save();
    }
    root.append(grid(
      inputs(h("h4", null, "Rate yourself as a lender would (1–10)"), C.map(c => field(c[1], st, c[0], { type: "range", min: 1, max: 10, step: 1 }, draw))),
      stage(svg, h("div", { class: "readouts" }, readout("Overall", score)), verdict)
    ));
    draw();
  };

  /* ---------------------------------------------------------------
     Delegation builder + Project Oxygen self-check
  ---------------------------------------------------------------- */
  T.delegate = root => {
    const st = persisted("delegate", { task: "", who: "", resp: "", results: "", authority: 2, observe: "", feedback: "", oxygen: [] });
    const levels = ["Look into it and report back", "Recommend a decision", "Decide, then tell me", "Decide and act, tell me later", "Fully yours"];
    const ladder = h("div", { class: "ladder" }, levels.map((l, i) => h("button", { class: "rung", type: "button", onclick: () => { st.authority = i; paint(); } }, h("b", null, i + 1), h("span", null, l))));
    const ta = (k, ph) => { const t = h("textarea", { rows: 2, placeholder: ph }); t.value = st[k]; t.oninput = () => { st[k] = t.value; paint(); }; return t; };
    const inp = (k, ph) => { const t = h("input", { class: "num wide", placeholder: ph }); t.value = st[k]; t.oninput = () => { st[k] = t.value; paint(); }; return t; };
    const meter = h("div", { class: "meter" }, h("div", { class: "meter-fill" })), meterLab = h("span", { class: "meter-lab" });
    const ox = ["Is a good coach", "Empowers the team, doesn't micromanage", "Creates an inclusive team environment", "Is productive and results-oriented", "Is a good communicator who listens", "Supports career development and discusses performance", "Has a clear vision and strategy", "Has key technical skills", "Collaborates across the organization", "Is a strong decision maker"];
    const oxList = h("div", { class: "checks" }, ox.map((o, i) => { const c = h("input", { type: "checkbox", checked: st.oxygen.includes(i) }); c.onchange = () => { st.oxygen = c.checked ? [...new Set([...st.oxygen, i])] : st.oxygen.filter(x => x !== i); paint(); }; return h("label", { class: "check" }, c, h("span", null, o)); }));
    const oxScore = h("div", { class: "meter" }, h("div", { class: "meter-fill alt" })), oxLab = h("span", { class: "meter-lab" });
    function brief() {
      return `DELEGATION BRIEF\nTask: ${st.task || "—"}\nOwner: ${st.who || "—"}\n\n1. Specific responsibilities: ${st.resp || "—"}\n2. Expected results: ${st.results || "—"}\n3. Level of authority: ${levels[st.authority]}\n4. How I'll observe: ${st.observe || "—"}\n5. Feedback plan: ${st.feedback || "—"}`;
    }
    function paint() {
      ladder.querySelectorAll(".rung").forEach((r, i) => r.classList.toggle("on", i <= st.authority));
      const filled = ["task", "who", "resp", "results", "observe", "feedback"].filter(k => (st[k] || "").trim()).length;
      meter.firstChild.style.width = (filled / 6 * 100) + "%";
      meterLab.textContent = filled === 6 ? "Complete hand-off ✓" : `${filled}/6 parts filled in`;
      oxScore.firstChild.style.width = (st.oxygen.length * 10) + "%";
      oxLab.textContent = `${st.oxygen.length} of 10 Project Oxygen behaviors you'd claim today`;
      st.save();
    }
    root.append(grid(
      inputs(
        h("label", { class: "field" }, h("span", { class: "field-label" }, "What are you handing off?"), inp("task", "e.g. Weekly project status report")),
        h("label", { class: "field" }, h("span", { class: "field-label" }, "To whom?"), inp("who", "Name or role")),
        h("label", { class: "field" }, h("span", { class: "field-label" }, "1 · Specific responsibilities"), ta("resp", "Exactly what they own")),
        h("label", { class: "field" }, h("span", { class: "field-label" }, "2 · Expected results"), ta("results", "What done looks like, and by when"))
      ),
      stage(
        h("h4", null, "3 · Level of authority"), ladder,
        h("label", { class: "field" }, h("span", { class: "field-label" }, "4 · How you'll observe"), ta("observe", "Check-ins, metrics, dashboards")),
        h("label", { class: "field" }, h("span", { class: "field-label" }, "5 · Feedback as needed"), ta("feedback", "When and how you'll give feedback")),
        meter, meterLab,
        h("div", { class: "btn-row" }, h("button", { class: "btn", onclick: e => copyText(brief(), e.target) }, "Copy delegation brief"))
      )
    ), h("div", { class: "tool-sub" }, h("h4", null, "Manager self-check: Google's Project Oxygen"), oxList, oxScore, oxLab));
    paint();
  };

  /* ---------------------------------------------------------------
     Buyer's journey mapper
  ---------------------------------------------------------------- */
  T.journey = root => {
    const stages = ["Need recognition", "Info search", "Evaluation", "Purchase", "Post-purchase"];
    const st = persisted("journey", { they: ["", "", "", "", ""], we: ["", "", "", "", ""], gap: [false, false, false, false, false], active: 0 });
    const W = 600, H = 70;
    const svg = s("svg", { viewBox: `0 0 ${W} ${H}`, class: "chart journey-line", role: "img", "aria-label": "Journey progress" });
    const path = s("path", { d: `M30,35 C130,0 170,70 270,35 S430,0 570,35`, class: "j-path" });
    svg.appendChild(path);
    const stops = stages.map((_, i) => { const c = s("circle", { r: 9, class: "j-stop" }); svg.appendChild(c); return c; });
    const runner = s("circle", { r: 6, class: "j-runner" }); svg.appendChild(runner);
    const len = () => path.getTotalLength();
    const tabs = h("div", { class: "j-tabs", role: "tablist" });
    const panel = h("div", { class: "j-panel" });
    const holder = {};
    function placeStops() { try { const L = len(); stages.forEach((_, i) => { const p = path.getPointAtLength(L * i / 4); stops[i].setAttribute("cx", p.x); stops[i].setAttribute("cy", p.y); }); } catch {} }
    function render() {
      tabs.innerHTML = "";
      stages.forEach((sg, i) => tabs.append(h("button", { role: "tab", class: "j-tab" + (i === st.active ? " on" : "") + (st.gap[i] ? " gap" : ""), "aria-selected": i === st.active, onclick: () => { st.active = i; render(); } }, h("b", null, i + 1), sg)));
      stops.forEach((c, i) => { c.classList.toggle("done", !!(st.they[i] && st.we[i])); c.classList.toggle("gap", st.gap[i]); });
      const i = st.active;
      const they = h("textarea", { rows: 4, placeholder: "What does your customer do at this stage?" }); they.value = st.they[i];
      const we = h("textarea", { rows: 4, placeholder: "What do you do at this stage?" }); we.value = st.we[i];
      const gap = h("input", { type: "checkbox", checked: st.gap[i] });
      they.oninput = () => { st.they[i] = they.value; st.save(); stops[i].classList.toggle("done", !!(st.they[i] && st.we[i])); };
      we.oninput = () => { st.we[i] = we.value; st.save(); stops[i].classList.toggle("done", !!(st.they[i] && st.we[i])); };
      gap.onchange = () => { st.gap[i] = gap.checked; st.save(); render(); };
      panel.innerHTML = "";
      panel.append(h("div", { class: "j-lanes" },
        h("label", { class: "field" }, h("span", { class: "field-label" }, "What your customer does"), they),
        h("label", { class: "field" }, h("span", { class: "field-label" }, "What you do"), we)),
        h("label", { class: "check" }, gap, h("span", null, "Flag as a gap that needs work")));
      try { const L = len(); tweenSlot(holder, "pos", L * i / 4, v => { const p = path.getPointAtLength(v); runner.setAttribute("cx", p.x); runner.setAttribute("cy", p.y); }, 800); } catch {}
      st.save();
    }
    const gaps = h("button", { class: "btn btn-ghost", onclick: e => copyText(stages.map((sg, i) => `${i + 1}. ${sg}${st.gap[i] ? "  [GAP]" : ""}\n   Customer: ${st.they[i] || "—"}\n   Us: ${st.we[i] || "—"}`).join("\n\n"), e.target) }, "Copy journey map");
    root.append(svg, tabs, panel, h("div", { class: "btn-row" }, gaps));
    requestAnimationFrame(() => { placeStops(); render(); });
  };

  /* ---------------------------------------------------------------
     Worker classification self-check
  ---------------------------------------------------------------- */
  T.classify = root => {
    const Q = [
      ["You set their hours and where they work", 1],
      ["You train them on how to do the work your way", 1],
      ["You supply the tools, equipment and software", 1],
      ["They work only (or mostly) for you", 1],
      ["The work is a core, ongoing part of your business", 1],
      ["They can hire helpers or subcontract the work", -1],
      ["They invoice you and can make or lose money on a job", -1],
      ["They market their services to other clients", -1]
    ];
    const st = persisted("classify", { a: Q.map(() => null) });
    const list = h("div", { class: "yn-list" });
    const needle = h("div", { class: "lean-dot" });
    const lean = h("div", { class: "lean" }, h("span", null, "Independent contractor"), h("div", { class: "lean-track" }, needle), h("span", null, "Employee"));
    const out = h("div", { class: "callout" });
    function render() {
      list.innerHTML = "";
      Q.forEach((q, i) => {
        const yes = h("button", { type: "button", class: "yn" + (st.a[i] === true ? " on" : ""), onclick: () => { st.a[i] = true; render(); } }, "Yes");
        const no = h("button", { type: "button", class: "yn" + (st.a[i] === false ? " on" : ""), onclick: () => { st.a[i] = false; render(); } }, "No");
        list.append(h("div", { class: "yn-row" }, h("span", null, q[0]), h("span", { class: "yn-btns" }, yes, no)));
      });
      const answered = st.a.filter(x => x !== null).length;
      let sc = 0; Q.forEach((q, i) => { if (st.a[i] === true) sc += q[1]; if (st.a[i] === false) sc -= q[1]; });
      const t = (sc + Q.length) / (2 * Q.length);
      needle.style.left = (t * 100) + "%";
      out.innerHTML = "";
      out.append(h("strong", null, answered < Q.length ? `${answered}/${Q.length} answered` : t > 0.6 ? "Leans employee" : t < 0.4 ? "Leans contractor" : "Mixed signals"),
        h("p", null, "Remember there's no such thing as a '1099 employee.' This check only points you to the right question for your lawyer or HR professional. It is not legal advice. The tests vary by agency and by state."));
      st.save();
    }
    root.append(list, lean, out);
    render();
  };

  /* ---------------------------------------------------------------
     Need → Solution → Value table
  ---------------------------------------------------------------- */
  T.process = root => {
    const st = persisted("process", { rows: [
      { need: "Expenses aren't categorized, so we can't see profitability", sol: "Outsourced bookkeeper who knows our industry", owner: "", value: "Clear picture of margins by service line" },
      { need: "Nobody owns follow-up on projects", sol: "Project manager role plus a weekly on/off-track board", owner: "", value: "The founder isn't the bottleneck" },
      { need: "", sol: "", owner: "", value: "" }
    ], ninety: [] });
    const body = h("div", { class: "nsv" });
    const ninety = ["Processes for the core work are written down", "Each area has an owner who reports metrics weekly", "Clients have a contact other than me", "Someone else can approve spending and payroll", "Sales and new business keep running without me"];
    const nl = h("div", { class: "checks" });
    const bar = h("div", { class: "meter" }, h("div", { class: "meter-fill" })), lab = h("span", { class: "meter-lab" });
    function render() {
      body.innerHTML = "";
      body.append(h("div", { class: "nsv-row head" }, h("span", null, "Burning need / problem"), h("span", null, "Solution (tech, hire, partner)"), h("span", null, "Owner"), h("span", null, "Value created"), h("span")));
      st.rows.forEach((r, i) => {
        const cell = k => { const t = h("textarea", { rows: 2 }); t.value = r[k]; t.oninput = () => { r[k] = t.value; st.save(); }; return t; };
        body.append(h("div", { class: "nsv-row" }, cell("need"), h("span", { class: "arrow" }, cell("sol")), cell("owner"), cell("value"),
          h("button", { class: "x", title: "Remove row", "aria-label": "Remove row", onclick: () => { st.rows.splice(i, 1); render(); } }, "×")));
      });
      nl.innerHTML = "";
      ninety.forEach((n, i) => { const c = h("input", { type: "checkbox", checked: st.ninety.includes(i) }); c.onchange = () => { st.ninety = c.checked ? [...new Set([...st.ninety, i])] : st.ninety.filter(x => x !== i); render(); }; nl.append(h("label", { class: "check" }, c, h("span", null, n))); });
      bar.firstChild.style.width = st.ninety.length / ninety.length * 100 + "%";
      lab.textContent = st.ninety.length === ninety.length ? "You could take 90 days off." : `${st.ninety.length}/${ninety.length}: not yet 90-day ready`;
      st.save();
    }
    root.append(h("div", { class: "nsv-scroll" }, body),
      h("div", { class: "btn-row" }, h("button", { class: "btn btn-ghost", onclick: () => { st.rows.push({ need: "", sol: "", owner: "", value: "" }); render(); } }, "+ Add a row")),
      h("div", { class: "tool-sub" }, h("h4", null, "The 90-day test"), nl, bar, lab));
    render();
  };

  /* ---------------------------------------------------------------
     EBITDA valuation + 30/30/30/10 split
  ---------------------------------------------------------------- */
  T.valuation = root => {
    const st = persisted("valuation", { ebitda: 400000, mult: 4.5 });
    const big = h("strong", { class: "huge" });
    const W = 360, H = 60, L = 14, R = 346, lo = 2, hi = 8;
    const x = m => L + (m - lo) / (hi - lo) * (R - L);
    const band = s("svg", { viewBox: `0 0 ${W} ${H}`, class: "chart", role: "img", "aria-label": "Multiple range" },
      s("line", { x1: L, x2: R, y1: 30, y2: 30, class: "track" }),
      s("rect", { x: x(3.4), width: x(5.5) - x(3.4), y: 22, height: 16, rx: 8, class: "band" }),
      s("text", { x: (x(3.4) + x(5.5)) / 2, y: 14, "text-anchor": "middle", class: "tick" }, "3.4–5.5× cited for 2022"),
      ...[2, 3, 4, 5, 6, 7, 8].map(m => s("text", { x: x(m), y: 56, "text-anchor": "middle", class: "tick" }, m + "×")));
    const knob = s("circle", { cy: 30, r: 10, class: "knob" }); band.appendChild(knob);
    const donut = s("svg", { viewBox: "0 0 220 220", class: "chart donut", role: "img", "aria-label": "30/30/30/10 split" });
    const split = [["Alternative investments", 0.3, "d1"], ["Taxes", 0.3, "d2"], ["Back into the business", 0.3, "d3"], ["Whatever you like", 0.1, "d4"]];
    const Rr = 80, Cc = 2 * Math.PI * Rr;
    const rings = split.map(sp => { const c = s("circle", { cx: 110, cy: 110, r: Rr, class: "ring " + sp[2], "stroke-dasharray": `0 ${Cc}`, transform: "rotate(-90 110 110)" }); donut.appendChild(c); return c; });
    const center = s("text", { x: 110, y: 116, "text-anchor": "middle", class: "donut-c" }); donut.appendChild(center);
    const legend = h("div", { class: "legend" });
    const holder = {};
    function draw() {
      const v = st.ebitda * st.mult;
      countTo(big, v, n => money(n));
      animAttrs(knob, { cx: x(st.mult) });
      center.textContent = moneyShort(v);
      holder._val = Object.assign(holder._val || {}, { p: holder.drawn ? 1 : 0 }); holder.drawn = true;
      tweenSlot(holder, "p", 1, p => {
        let off = 0;
        split.forEach((sp, i) => { const len = Cc * sp[1] * p; rings[i].setAttribute("stroke-dasharray", `${Math.max(len - 3, 0)} ${Cc}`); rings[i].setAttribute("stroke-dashoffset", -off); off += Cc * sp[1] * p; });
      }, 1000);
      legend.innerHTML = "";
      split.forEach(sp => legend.append(h("div", { class: "lg" }, h("i", { class: sp[2] }), h("span", null, `${sp[1] * 100}% · ${sp[0]}`), h("b", null, money(v * sp[1])))));
      st.save();
    }
    root.append(grid(
      inputs(
        field("Annual EBITDA", st, "ebitda", { prefix: "$", hint: "Earnings before interest, taxes, depreciation, amortization" }, draw),
        field("Multiple", st, "mult", { type: "range", min: 2, max: 8, step: 0.1, fmt: v => Number(v).toFixed(1) + "×" }, draw),
        h("div", { class: "price-head" }, h("span", null, "Estimated value"), big),
        band
      ),
      stage(h("h4", null, "If you sold: 30 / 30 / 30 / 10"), donut, legend)
    ), note("A study aid, not a valuation. Real multiples depend on your industry, size, growth, how much the business depends on you, and timing. Talk to a wealth manager and a tax professional."));
    draw();
  };

  /* ---------------------------------------------------------------
     Output dashboard designer
  ---------------------------------------------------------------- */
  T.dashboard = root => {
    const st = persisted("dashboard", { rows: [
      { name: "Estimates sent", cadence: "Monthly", target: 12, actual: 9 },
      { name: "Projects completed", cadence: "Weekly", target: 6, actual: 6 },
      { name: "Revenue ($k)", cadence: "Weekly", target: 30, actual: 26 },
      { name: "Performance vs benchmark (%)", cadence: "Monthly", target: 10, actual: 12 }
    ] });
    const ed = h("div", { class: "dash-edit" });
    const board = h("div", { class: "dash-board" });
    function renderBoard() {
      board.innerHTML = "";
      board.append(h("div", { class: "dash-title" }, h("span", null, "Weekly scorecard"), h("small", null, new Date().toLocaleDateString("en-US", { month: "short", day: "numeric" }))));
      st.rows.forEach(r => {
        const p = r.target ? r.actual / r.target : 0;
        const fill = h("div", { class: "dash-fill" + (p >= 1 ? " on" : p >= 0.85 ? " near" : " off") });
        board.append(h("div", { class: "dash-row" },
          h("div", { class: "dash-meta" }, h("b", null, r.name || "Untitled"), h("small", null, r.cadence)),
          h("div", { class: "dash-bar" }, fill),
          h("div", { class: "dash-num" }, `${r.actual} / ${r.target}`),
          h("span", { class: "badge " + (p >= 1 ? "on" : p >= 0.85 ? "near" : "off") }, p >= 1 ? "On track" : p >= 0.85 ? "Close" : "Off track")));
        requestAnimationFrame(() => requestAnimationFrame(() => { fill.style.width = Math.min(p, 1.2) / 1.2 * 100 + "%"; }));
      });
      st.save();
    }
    function renderEdit() {
      ed.innerHTML = "";
      st.rows.forEach((r, i) => {
        const name = h("input", { class: "num wide", value: r.name, placeholder: "Metric" }); name.oninput = () => { r.name = name.value; renderBoard(); };
        const cad = h("select", null, ["Daily", "Weekly", "Monthly", "Quarterly"].map(c => h("option", { selected: c === r.cadence }, c))); cad.onchange = () => { r.cadence = cad.value; renderBoard(); };
        const tg = h("input", { class: "num", value: r.target, inputmode: "decimal", "aria-label": "Target" }); tg.oninput = () => { r.target = num(tg.value); renderBoard(); };
        const ac = h("input", { class: "num", value: r.actual, inputmode: "decimal", "aria-label": "Actual" }); ac.oninput = () => { r.actual = num(ac.value); renderBoard(); };
        ed.append(h("div", { class: "dash-erow" }, name, cad, h("label", null, "Target", tg), h("label", null, "Actual", ac), h("button", { class: "x", "aria-label": "Remove", onclick: () => { st.rows.splice(i, 1); renderEdit(); renderBoard(); } }, "×")));
      });
      ed.append(h("button", { class: "btn btn-ghost", onclick: () => { st.rows.push({ name: "", cadence: "Weekly", target: 10, actual: 0 }); renderEdit(); renderBoard(); } }, "+ Add metric"));
    }
    root.append(grid(inputs(h("h4", null, "Your output metrics"), ed), stage(board)),
      note("Pick outputs your team controls and can count. Make them visible, and let the team compete against the goal."));
    renderEdit(); renderBoard();
  };

  window.TOOLS = T;
})();
