/* Live demonstrations for the opening prototype. No CDNs. */
(() => {
  const $ = (id) => document.getElementById(id);
  const sigma = 5.670374419e-8, S = 1361, T0 = (S / (4 * sigma)) ** 0.25;
  const line = (x, y, X, Y, color, marker = "", w = 2.5) =>
    `<line x1="${x}" y1="${y}" x2="${X}" y2="${Y}" stroke="${color}" stroke-width="${w}" ${marker ? `marker-end="url(#${marker})"` : ""}/>`;

  function heatArrows(cx, cy, r, q, marker, n = 12) {
    const reach = r + 8 + Math.min(28, 8 + (q / (S / 4)) * 14);
    return Array.from({ length: n }, (_, i) => {
      const a = i * 2 * Math.PI / n;
      return line(cx + (r + 6) * Math.cos(a), cy + (r + 6) * Math.sin(a),
                  cx + reach * Math.cos(a), cy + reach * Math.sin(a), "#c45d38", marker);
    }).join("");
  }

  function balance() {
    if (!$("t")) return;
    const t = +$("t").value, q = sigma * t ** 4, net = S / 4 - q;
    $("tv").textContent = t + " K";
    $("balltext").textContent = t + " K";
    $("ball").setAttribute("fill", t > T0 + 1 ? "#ad6652" : t < T0 - 1 ? "#678ba9" : "#5b87a3");
    $("heat").innerHTML = heatArrows(340, 132, 58, q, "h");
    const BAR_BASE = 270, BAR_H = 150, FMAX = sigma * 400 ** 4;
    const hIn = BAR_H * Math.min(1, (S / 4) / FMAX);
    const hOut = BAR_H * Math.min(1, q / FMAX);
    $("barIn").setAttribute("y", BAR_BASE - hIn);
    $("barIn").setAttribute("height", Math.max(0.5, hIn));
    $("barOut").setAttribute("y", BAR_BASE - hOut);
    $("barOut").setAttribute("height", Math.max(0.5, hOut));
    const eq = Math.abs(net) < 3;
    $("pinout").innerHTML = eq
      ? '<span class="in">Power in</span> = <span class="out">Power out</span>'
      : net > 0
        ? '<span class="in">Power in</span> &gt; <span class="out">Power out</span>'
        : '<span class="in">Power in</span> &lt; <span class="out">Power out</span>';
    $("balance").textContent =
      `Absorbed ${(S / 4).toFixed(1)} W/m² · Emitted ${q.toFixed(1)} W/m². ` +
      (eq ? "Approximately in equilibrium." : net > 0 ? "The sphere warms." : "The sphere cools.");
  }

  /* c_A dT/dt = S/4 − σT⁴ */
  const sim = { playing: false, t: 0, T: 180, last: 0, raf: 0, trace: [] };
  function tauOf(cA) { return cA / (4 * sigma * T0 ** 3); }
  function dTdt(T, cA) { return (S / 4 - sigma * T ** 4) / cA; }
  function rk4(T, cA, dt) {
    const k1 = dTdt(T, cA), k2 = dTdt(T + 0.5 * dt * k1, cA);
    const k3 = dTdt(T + 0.5 * dt * k2, cA), k4 = dTdt(T + dt * k3, cA);
    return Math.max(1, T + dt * (k1 + 2 * k2 + 2 * k3 + k4) / 6);
  }
  const TMAX_S = 12 * 3600, PLAY_S_PER_HOUR = 0.6;
  function simScales() {
    return {
      tMax: TMAX_S,
      X: (t) => 250 + (t / TMAX_S) * 400,
      Y: (T) => 250 - (T - 120) / 300 * 200
    };
  }
  function ghost(tInit, cA, sc) {
    let T = tInit, pts = [];
    const n = 100, dt = sc.tMax / n;
    for (let i = 0; i <= n; i++) {
      pts.push(`${i ? "L" : "M"}${sc.X(i * dt).toFixed(1)},${sc.Y(T).toFixed(1)}`);
      T = rk4(T, cA, dt);
    }
    return pts.join(" ");
  }
  function drawSimFrame() {
    if (!$("simScene")) return;
    const cA = +$("cA").value, tInit = +$("tInit").value;
    $("cAv").textContent = (cA / 1000).toFixed(0) + " kJ m⁻² K⁻¹";
    $("tInitv").textContent = tInit + " K";
    const sc = simScales();
    const T = sim.trace.length ? sim.T : T0;
    let g = "";
    g += '<path d="M250 40V250H650" fill="none" stroke="#526478"/>';
    g += `<line x1="250" y1="${sc.Y(T0)}" x2="650" y2="${sc.Y(T0)}" stroke="#3979b5" stroke-width="1.5" stroke-dasharray="5 4"/>`;
    g += `<path d="${ghost(180, cA, sc)}" fill="none" stroke="#c5d4e0" stroke-width="2"/>`;
    g += `<path d="${ghost(380, cA, sc)}" fill="none" stroke="#e8c4b6" stroke-width="2"/>`;
    if (sim.trace.length > 1) {
      g += `<path d="${sim.trace.map((p, i) => `${i ? "L" : "M"}${sc.X(p.t).toFixed(1)},${sc.Y(p.T).toFixed(1)}`).join(" ")}" fill="none" stroke="#3979b5" stroke-width="3"/>`;
    }
    g += `<circle cx="${sc.X(Math.min(sim.t, sc.tMax))}" cy="${sc.Y(T)}" r="6" fill="#c45d38"/>`;
    g += '<text x="250" y="24" font-size="14">T (K)</text>';
    g += '<text x="450" y="278" text-anchor="middle" font-size="14">Time (h)</text>';
    for (const h of [0, 4, 8, 12]) {
      g += `<text x="${sc.X(h * 3600)}" y="268" text-anchor="middle" font-size="13">${h}</text>`;
    }
    g += `<text x="240" y="${sc.Y(T0) + 4}" text-anchor="end" font-size="13">${T0.toFixed(0)}</text>`;
    g += `<circle cx="110" cy="140" r="52" fill="${T > T0 + 1 ? "#ad6652" : "#678ba9"}"/>`;
    g += `<text x="110" y="146" text-anchor="middle" fill="white" font-size="18" font-weight="bold">${T.toFixed(0)} K</text>`;
    g += heatArrows(110, 140, 52, sigma * T ** 4, "simH", 8);
    $("simScene").innerHTML = g;
    $("simout").textContent =
      `c_A = ${(+cA).toExponential(1)} J m⁻² K⁻¹ · τ ≈ ${(tauOf(cA) / 3600).toFixed(2)} h. ` +
      `Now ${T.toFixed(1)} K at t = ${(sim.t / 60).toFixed(1)} min. Destination ${T0.toFixed(1)} K.`;
  }
  function resetSim() {
    sim.playing = false; sim.t = 0; sim.T = +$("tInit").value; sim.trace = [{ t: 0, T: sim.T }];
    if (sim.raf) cancelAnimationFrame(sim.raf);
    const play = $("simPlay");
    if (play) play.setAttribute("aria-pressed", "false");
    drawSimFrame();
  }
  function tick(now) {
    if (!sim.playing) return;
    const cA = +$("cA").value, sc = simScales();
    const dtWall = Math.min(0.05, (now - sim.last) / 1000);
    sim.last = now;
    const dtSim = dtWall * (3600 / PLAY_S_PER_HOUR);
    const steps = 8;
    for (let i = 0; i < steps; i++) sim.T = rk4(sim.T, cA, dtSim / steps);
    sim.t += dtSim;
    sim.trace.push({ t: sim.t, T: sim.T });
    if (sim.trace.length > 400) sim.trace.splice(0, sim.trace.length - 400);
    drawSimFrame();
    if (sim.t > sc.tMax * 1.05) { sim.playing = false; $("simPlay").setAttribute("aria-pressed", "false"); return; }
    sim.raf = requestAnimationFrame(tick);
  }
  function setupSim() {
    if (!$("simScene")) return;
    $("tInit").addEventListener("input", resetSim);
    $("cA").addEventListener("input", resetSim);
    $("simPlay").onclick = () => {
      sim.playing = !sim.playing;
      $("simPlay").setAttribute("aria-pressed", sim.playing ? "true" : "false");
      if (sim.playing) {
        if (!sim.trace.length) { sim.T = +$("tInit").value; sim.t = 0; sim.trace = [{ t: 0, T: sim.T }]; }
        sim.last = performance.now();
        sim.raf = requestAnimationFrame(tick);
      }
    };
    $("simPause").onclick = () => { sim.playing = false; $("simPlay").setAttribute("aria-pressed", "false"); };
    $("simReset").onclick = resetSim;
    sim.T = T0;
    sim.trace = [];
    drawSimFrame();
  }

  function tilt() {
    if (!$("angle")) return;
    const a = +$("angle").value, r = a * Math.PI / 180, c = Math.cos(r);
    $("av").textContent = a + "°";
    $("plateGroup").setAttribute("transform", `rotate(${-a} 340 140)`);
    $("projection").setAttribute("y1", 140 - 100 * c);
    $("projection").setAttribute("y2", 140 + 100 * c);
    $("plateRays").innerHTML = Array.from({ length: 13 }, (_, i) => {
      const y = 20 + i * 20, hit = Math.abs(y - 140) < 100 * c + 1e-8 && c > 1e-6;
      return line(90, y, hit ? 340 + (y - 140) * Math.tan(r) : 650, y, hit ? "#c28a19" : "#e6e9ec");
    }).join("");
    const nx = 340 - 80 * Math.cos(r), ny = 140 + 80 * Math.sin(r);
    const rarc = 44;
    const arc = a < 1
      ? ""
      : `<path d="M${340 - rarc} 140 A${rarc} ${rarc} 0 0 1 ${340 - rarc * Math.cos(r)} ${140 + rarc * Math.sin(r)}" fill="none" stroke="#526478" stroke-width="1.6"/>
         <text x="${340 - rarc * Math.cos(r / 2) - 4}" y="${140 + rarc * Math.sin(r / 2) + 16}" font-size="16" font-weight="700">θ</text>`;
    $("plateAnnot").innerHTML =
      line(340, 140, nx, ny, "#3979b5", "pn") +
      `<text x="${nx - 6}" y="${ny + 18}" font-size="15" fill="#3979b5">n̂</text>` + arc;
    $("plateout").textContent = `θ = ${a}° · cos θ = ${c.toFixed(3)} · Intercepted power on 1 m²: ${(S * c).toFixed(1)} W.`;
  }

  const Xd = (d) => 70 + (d - 0.5) / 4.5 * 580;
  const Yt = (t) => 255 - t / 420 * 220;
  function setupDistance() {
    if (!$("axes")) return;
    let ax = '<path d="M70 35V255H650" fill="none" stroke="#526478"/>';
    for (let t = 0; t <= 400; t += 100) {
      ax += line(70, Yt(t), 650, Yt(t), "#e4e9ef") + `<text x="60" y="${Yt(t) + 5}" text-anchor="end" font-size="15">${t}</text>`;
    }
    for (let d = 1; d <= 5; d++) ax += `<text x="${Xd(d)}" y="278" text-anchor="middle" font-size="15">${d}</text>`;
    ax += '<text x="70" y="22" font-size="15">Temperature (K)</text><text x="360" y="302" text-anchor="middle" font-size="15">Distance (AU)</text>';
    $("axes").innerHTML = ax;
    $("curve").setAttribute("d", Array.from({ length: 201 }, (_, i) => {
      const d = 0.5 + i * 4.5 / 200;
      return `${i ? "L" : "M"}${Xd(d)},${Yt(T0 / Math.sqrt(d))}`;
    }).join(" "));
  }
  function distance() {
    if (!$("d")) return;
    const d = +$("d").value, t = T0 / Math.sqrt(d);
    $("dv").textContent = d.toFixed(2) + " AU";
    $("dot").setAttribute("cx", Xd(d));
    $("dot").setAttribute("cy", Yt(t));
    const px = 130 + (d - 0.5) / 4.5 * 500;
    $("planet").setAttribute("cx", px);
    const nRay = Math.max(2, Math.round(7 / Math.sqrt(d)));
    let rays = "";
    for (let i = 0; i < nRay; i++) {
      const y = 70 - (nRay - 1) * 6 + i * 12;
      rays += line(98, y, px - 18, y, "#c28a19", "orbS", 2);
    }
    $("orbitRays").innerHTML = rays;
    $("orbitLab").setAttribute("x", px);
    $("orbitLab").textContent = `${d.toFixed(2)} AU · ${t.toFixed(0)} K`;
    $("distanceout").textContent =
      `Sunlight ${(S / d ** 2).toFixed(1)} W/m² (×1/d²) · Equilibrium ${t.toFixed(1)} K (×1/√d).`;
  }

  const XT = (T) => 70 + (T - 140) / 260 * 560;
  const Yf = (f) => 250 - f / (sigma * 400 ** 4) * 200;
  function setupT4() {
    if (!$("t4axes")) return;
    let ax = '<path d="M70 35V250H640" fill="none" stroke="#526478"/>';
    for (let f = 0; f <= 1400; f += 350) {
      ax += line(70, Yf(f), 640, Yf(f), "#e4e9ef") + `<text x="60" y="${Yf(f) + 5}" text-anchor="end" font-size="14">${f}</text>`;
    }
    for (const T of [150, 200, 250, 300, 350, 400]) {
      ax += `<text x="${XT(T)}" y="272" text-anchor="middle" font-size="14">${T}</text>`;
    }
    ax += '<text x="70" y="22" font-size="14">σT⁴ (W/m²)</text><text x="355" y="298" text-anchor="middle" font-size="14">Temperature (K)</text>';
    $("t4axes").innerHTML = ax;
    $("t4curve").setAttribute("d", Array.from({ length: 201 }, (_, i) => {
      const T = 140 + i * 260 / 200;
      return `${i ? "L" : "M"}${XT(T)},${Yf(sigma * T ** 4)}`;
    }).join(" "));
  }
  function t4() {
    if (!$("t4t")) return;
    const T = +$("t4t").value, f = sigma * T ** 4, f150 = sigma * 150 ** 4;
    $("t4v").textContent = T + " K";
    $("t4dot").setAttribute("cx", XT(T));
    $("t4dot").setAttribute("cy", Yf(f));
    const ratio = f / f150;
    const nHot = Math.max(1, Math.round(ratio));
    let bodies = "";
    function body(cx, temp, n, fill) {
      let s = `<rect x="${cx - 48}" y="36" width="96" height="96" rx="10" fill="${fill}"/>`;
      s += `<text x="${cx}" y="92" text-anchor="middle" fill="white" font-size="18" font-weight="bold">${temp} K</text>`;
      for (let i = 0; i < n; i++) {
        const a = n === 1 ? -Math.PI / 2 : i * 2 * Math.PI / n;
        s += line(cx + 54 * Math.cos(a), 84 + 54 * Math.sin(a),
                  cx + 76 * Math.cos(a), 84 + 76 * Math.sin(a), "#c45d38", "t4h");
      }
      s += `<text x="${cx}" y="168" text-anchor="middle" font-size="14">${(sigma * temp ** 4).toFixed(0)} W/m²</text>`;
      return s;
    }
    bodies += body(170, 150, 1, "#8aa4b8");
    bodies += body(510, T, Math.min(24, nHot), T > T0 ? "#ad6652" : "#678ba9");
    $("t4bodies").innerHTML = bodies;
    $("t4out").textContent =
      `Relative to 150 K: ×${ratio.toFixed(2)}. Doubling 150 → 300 K is exactly ×16.`;
  }

  function size() {
    if (!$("sizeR")) return;
    const rel = +$("sizeR").value;
    $("sizev").textContent = "×" + rel.toFixed(2);
    const R0 = 42, cy = 145, Tlab = T0.toFixed(0) + " K";
    function sphere(cx, R, relHere) {
      let s = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="#678ba9"/>`;
      s += `<text x="${cx}" y="${cy + 5}" text-anchor="middle" fill="white" font-size="${R >= 36 ? 16 : 12}" font-weight="bold">${Tlab}</text>`;
      const nSun = Math.max(3, Math.round(3 * relHere));
      for (let i = 0; i < nSun; i++) {
        const y = nSun === 1 ? cy : cy - 0.72 * R + i * (1.44 * R) / (nSun - 1);
        const chord = Math.sqrt(Math.max(0, R * R - (y - cy) * (y - cy)));
        s += line(cx - R - 72, y, cx - chord - 4, y, "#c28a19", "ss");
      }
      for (let i = 0; i < 8; i++) {
        const a = i * 2 * Math.PI / 8;
        const y2 = cy + (R + 16) * Math.sin(a);
        if (y2 > 252) continue;
        s += line(cx + (R + 7) * Math.cos(a), cy + (R + 7) * Math.sin(a),
                  cx + (R + 16) * Math.cos(a), y2, "#c45d38", "sh");
      }
      const px = cx - R - 88;
      s += `<line x1="${px}" x2="${px}" y1="${cy - R}" y2="${cy + R}" stroke="#c45d38" stroke-width="5"/>`;
      s += `<text x="${cx}" y="272" text-anchor="middle" font-size="15" font-weight="600">radius ×${relHere.toFixed(2)}</text>`;
      s += `<text x="${cx}" y="292" text-anchor="middle" font-size="14">absorb and emit ×${(relHere * relHere).toFixed(2)}</text>`;
      s += `<text x="${cx}" y="312" text-anchor="middle" font-size="14">T = ${Tlab}</text>`;
      return s;
    }
    $("sizeScene").innerHTML = sphere(175, R0, 1) + sphere(500, R0 * rel, rel);
    $("sizeout").textContent =
      `The large sphere intercepts ×${(rel * rel).toFixed(2)} more sunlight and radiates ×${(rel * rel).toFixed(2)} more infrared. Equilibrium stays ${T0.toFixed(1)} K.`;
  }

  function fmt(x, n = 0) {
    return Number(x).toLocaleString("en-US", { maximumFractionDigits: n });
  }
  function bind(id, fn) {
    const el = $(id);
    if (!el) return;
    el.addEventListener("input", fn);
    fn();
  }

  function internalHeat() {
    if (!$("heatScene")) return;
    const P = 10 ** +$("heatP").value * 1e6, R = +$("heatR").value;
    const T = (S / (4 * sigma) + P / (4 * Math.PI * R * R * sigma)) ** 0.25;
    $("heatPv").textContent = (P / 1e6 >= 100 ? fmt(P / 1e6, 0) : fmt(P / 1e6, 1)) + " MW";
    $("heatRv").textContent = fmt(R, 0) + " m";
    const rPx = 18 + Math.sqrt(R) * 2.4;
    const cx = 340, cy = 150;
    let g = "";
    g += `<circle cx="${cx}" cy="${cy}" r="${rPx}" fill="${T > 400 ? "#ad6652" : "#678ba9"}"/>`;
    g += `<rect x="${cx - 18}" y="${cy - 10}" width="36" height="20" rx="3" fill="#23364a"/>`;
    g += `<text x="${cx}" y="${cy + 4}" text-anchor="middle" fill="#f4f7fa" font-size="11">CPU</text>`;
    g += `<text x="${cx}" y="${cy + rPx + 24}" text-anchor="middle" font-size="16" font-weight="600">${T.toFixed(0)} K</text>`;
    g += heatArrows(cx, cy, rPx, sigma * T ** 4, "", 10);
    $("heatScene").innerHTML = g;
    $("heatout").textContent =
      `T = ${T.toFixed(1)} K. Compact 10 m at 1 GW is 1936 K; 500 m is 328 K.`;
  }

  function radiator() {
    if (!$("radScene")) return;
    const T = +$("radT").value, n = +$("radN").value, eps = 0.9, P = 1e6;
    $("radTv").textContent = T + " K";
    $("radNv").textContent = String(n);
    const q = n * eps * sigma * T ** 4;
    const A = P / q;
    const X = (t) => 70 + (t - 250) / 150 * 560;
    const a250 = 1e6 / (2 * 0.9 * sigma * 250 ** 4);
    const Y = (a) => 250 - Math.min(a / a250, 1.05) * 190;
    let g = '<path d="M70 40V250H640" fill="none" stroke="#526478"/>';
    g += `<path d="${Array.from({ length: 151 }, (_, i) => {
      const t = 250 + i, a = 1e6 / (n * eps * sigma * t ** 4);
      return `${i ? "L" : "M"}${X(t).toFixed(1)},${Y(a).toFixed(1)}`;
    }).join(" ")}" fill="none" stroke="#c45d38" stroke-width="3"/>`;
    g += `<circle cx="${X(T)}" cy="${Y(A)}" r="6" fill="#3979b5"/>`;
    g += '<text x="40" y="48" font-size="13">A</text><text x="355" y="292" text-anchor="middle" font-size="14">T (K)</text>';
    for (const t of [250, 280, 310, 340, 370, 400]) {
      g += `<text x="${X(t)}" y="272" text-anchor="middle" font-size="13">${t}</text>`;
    }
    $("radScene").innerHTML = g;
    $("radout").textContent =
      `Net ${q.toFixed(0)} W/m² · panel ${fmt(A, 0)} m² per MW. Ideal one-face P/σT⁴ = ${fmt(P / (sigma * T ** 4), 0)} m².`;
    if ($("load")) loadMass();
  }

  function loadMass() {
    if (!$("load")) return;
    const P = 10 ** +$("load").value * 1e6;
    const T = $("radT") ? +$("radT").value : 323;
    const n = $("radN") ? +$("radN").value : 2;
    const qext = +$("env").value, mass = +$("mass").value, eta = 0.3, eps = 0.9;
    $("loadv").textContent = fmt(P / 1e6, 1) + " MW";
    $("envv").textContent = $("env").value + " W/m²";
    $("massv").textContent = mass.toFixed(1) + " kg/m²";
    const q = n * eps * sigma * T ** 4 - qext;
    const Apv = P / (eta * S);
    if (q <= 0) {
      $("loadout").textContent = "No positive net cooling at this temperature and environmental load.";
      return;
    }
    const A = P / q;
    $("loadout").textContent =
      `Panel ${fmt(A, 0)} m² · PV ${fmt(Apv, 0)} m² · ratio ${(A / Apv).toFixed(2)} · ` +
      `illustrative radiator mass ${fmt(A * mass / 1000, 1)} t. Ratio independent of load.`;
  }

  function planckB(lamUm, T) {
    const x = 14387.777 / (lamUm * T);
    if (x > 80) return 0;
    return 1 / (lamUm ** 5 * (Math.exp(x) - 1));
  }
  function planckPath(T, x0, x1, y0, y1) {
    const lo = Math.log10(0.2), hi = Math.log10(40), n = 120;
    const vals = [];
    for (let i = 0; i <= n; i++) vals.push(planckB(10 ** (lo + i * (hi - lo) / n), T));
    const mx = Math.max(...vals) || 1;
    return vals.map((v, i) => {
      const x = x0 + (i / n) * (x1 - x0);
      const y = y1 - (v / mx) * (y1 - y0);
      return `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`;
    }).join(" ");
  }
  function selective() {
    if (!$("selScene")) return;
    const a = +$("selA").value, T = 323, eps = 0.9;
    $("selAv").textContent = a.toFixed(2);
    const shaded = eps * sigma * T ** 4;
    const lit = shaded - a * S;
    const twoSh = 2 * shaded, twoOne = twoSh - a * S;
    const frac = (twoSh - twoOne) / twoSh;
    let g = '<path d="M40 36V200H360" fill="none" stroke="#526478"/>';
    g += `<path d="${planckPath(5778, 40, 360, 44, 200)}" fill="none" stroke="#c28a19" stroke-width="2.5"/>`;
    g += `<path d="${planckPath(323, 40, 360, 44, 200)}" fill="none" stroke="#c45d38" stroke-width="2.5"/>`;
    g += '<text x="90" y="28" font-size="12" fill="#9c6910">Sun 5778 K</text>';
    g += '<text x="250" y="28" font-size="12" fill="#b04e2c">323 K</text>';
    g += '<text x="200" y="218" text-anchor="middle" font-size="12">λ (µm, log)</text>';
    const hSh = Math.max(4, 140 * shaded / 1200), hLit = Math.max(4, 140 * Math.max(0, lit) / 1200);
    g += `<rect x="400" y="${230 - hSh}" width="70" height="${hSh}" fill="#678ba9"/>`;
    g += `<rect x="520" y="${230 - hLit}" width="70" height="${hLit}" fill="#c45d38"/>`;
    g += '<line x1="400" y1="230" x2="470" y2="230" stroke="#526478"/><line x1="520" y1="230" x2="590" y2="230" stroke="#526478"/>';
    g += '<text x="435" y="250" text-anchor="middle" font-size="13">shaded</text>';
    g += '<text x="555" y="250" text-anchor="middle" font-size="13">sunlit face</text>';
    g += '<text x="400" y="286" font-size="13">Bars: one-face net flux from zero. Spectra: normalized Planck B_λ.</text>';
    $("selScene").innerHTML = g;
    $("selout").textContent =
      `Shaded face ${shaded.toFixed(0)} W/m² · sunlit ${lit.toFixed(0)} · two faces one lit ${twoOne.toFixed(0)} ` +
      `(${(100 * frac).toFixed(0)}% penalty vs two shaded).`;
  }

  function combined() {
    if (!$("combScene")) return;
    const alpha = +$("alpha").value, etaRaw = +$("eta").value, eb = +$("eb").value, ef = 0.9;
    const eta = Math.min(etaRaw, alpha);
    $("alphav").textContent = alpha.toFixed(2);
    $("etav").textContent = etaRaw.toFixed(2);
    $("ebv").textContent = eb.toFixed(2);
    const T = (alpha * S / ((ef + eb) * sigma)) ** 0.25;
    const elec = eta * S, waste = (alpha - eta) * S, heat = alpha * S;
    const FMAX = S;
    const BAR_BASE = 250, BAR_H = 140;
    function bar(x, flux, fill) {
      const h = BAR_H * flux / FMAX;
      return `<rect x="${x}" y="${BAR_BASE - h}" width="28" height="${Math.max(0.5, h)}" fill="${fill}"/>`;
    }
    let g = '<rect x="180" y="40" width="320" height="22" fill="#e2b03a"/>';
    g += '<rect x="180" y="62" width="320" height="12" fill="#8aa4b8"/>';
    g += '<rect x="180" y="74" width="320" height="22" fill="#c45d38" opacity="0.85"/>';
    g += `<text x="340" y="56" text-anchor="middle" font-size="13">${T.toFixed(0)} K panel</text>`;
    g += bar(80, S, "#c28a19") + bar(200, elec, "#3979b5") + bar(320, waste, "#8aa4b8") + bar(440, heat, "#c45d38");
    g += '<text x="94" y="268" text-anchor="middle" font-size="12">S</text>';
    g += '<text x="214" y="268" text-anchor="middle" font-size="12">ηS</text>';
    g += '<text x="334" y="268" text-anchor="middle" font-size="12">waste</text>';
    g += '<text x="454" y="268" text-anchor="middle" font-size="12">heat</text>';
    g += '<text x="80" y="286" font-size="12">0</text>';
    $("combScene").innerHTML = g;
    $("combout").textContent =
      (etaRaw > alpha ? "Efficiency cannot exceed absorptivity; clamped. " : "") +
      `T = ${T.toFixed(1)} K. Electrical ${elec.toFixed(0)} W/m² · total heat ${heat.toFixed(0)} ` +
      `(η cancels in T if compute heat returns).`;
  }

  function architectures() {
    if (!$("archScene")) return;
    const n = +$("tiles").value;
    $("tilesv").textContent = n + " × " + n;
    let g = '<circle cx="120" cy="150" r="70" fill="#ad6652"/>';
    g += '<rect x="108" y="138" width="24" height="24" rx="3" fill="#23364a"/>';
    g += '<text x="120" y="248" text-anchor="middle" font-size="14">compact 3D</text>';
    const pitch = 200 / n, size = pitch - 6;
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        const x = 280 + i * pitch, y = 50 + j * pitch;
        g += `<rect x="${x}" y="${y}" width="${size}" height="${size}" rx="3" fill="#678ba9"/>`;
        g += `<rect x="${x + 2}" y="${y + 2}" width="${size * 0.42}" height="${size - 4}" fill="#e2b03a"/>`;
        g += `<rect x="${x + size * 0.52}" y="${y + 2}" width="${size * 0.42}" height="${size - 4}" fill="#c45d38"/>`;
      }
    }
    g += `<text x="480" y="290" text-anchor="middle" font-size="14">${n * n} modules · same T each</text>`;
    $("archScene").innerHTML = g;
    $("archout").textContent =
      `${n * n} identical modules. If each keeps the same local balance, array temperature does not grow with n². Networking and view factors are omitted.`;
  }

  function jensen() {
    if (!$("jensenout")) return;
    const mean = +$("mean").value, spread = +$("spread").value;
    $("meanv").textContent = mean + " K";
    $("spreadv").textContent = spread + " K";
    const t1 = mean - spread, t2 = mean + spread;
    const uni = sigma * mean ** 4;
    const non = 0.5 * (sigma * Math.max(1, t1) ** 4 + sigma * t2 ** 4);
    $("jensenout").textContent =
      `Patches at ${t1} K and ${t2} K. Uniform ${uni.toFixed(0)} W/m² · mean of fluxes ${non.toFixed(0)} W/m².`;
  }

  function pumping() {
    if (!$("pumpout")) return;
    const P = +$("mw").value * 1e6, dp = +$("dp").value * 1e5, dT = +$("dt").value, pe = +$("pe").value;
    $("mwv").textContent = $("mw").value + " MW";
    $("dpv").textContent = $("dp").value + " bar";
    $("dtv").textContent = dT + " K";
    $("pev").textContent = pe.toFixed(2);
    const cp = 4700, rho = 610;
    const mdot = P / (cp * dT);
    const oh = dp / (pe * rho * cp * dT);
    $("pumpout").textContent =
      `Mass flow ${mdot.toFixed(2)} kg/s (${(mdot / rho * 1000).toFixed(2)} L/s). Overhead ${(100 * oh).toFixed(2)}% · ${(oh * P / 1000).toFixed(1)} kW.`;
  }

  function heatpump() {
    if (!$("hpout")) return;
    const tc = +$("tc").value, lift = +$("lift").value, chi = +$("cop").value;
    $("tcv").textContent = tc + " K";
    $("liftv").textContent = lift + " K";
    $("copv").textContent = chi.toFixed(2);
    const th = tc + lift;
    let w = 0;
    if (lift > 0) w = 1 / (chi * tc / lift);
    const ar = (1 + w) * (tc / th) ** 4;
    $("hpout").textContent =
      `T_h = ${th} K. Extra work ${(100 * w).toFixed(1)}% of Q_c. Radiator area ×${ar.toFixed(2)} vs passive T_c. Solar area ×${(1 + w).toFixed(2)}.`;
  }

  if ($("rays")) {
    $("rays").innerHTML = [90, 111, 132, 153, 174].map((y) =>
      line(30, y, 340 - Math.sqrt(58 ** 2 - (y - 132) ** 2) - 4, y, "#c28a19", "s")
    ).join("");
  }
  if ($("t")) {
    $("t").addEventListener("input", balance);
    $("eq").onclick = () => { $("t").value = Math.round(T0); balance(); };
    balance();
  }
  setupSim();
  if ($("angle")) { $("angle").addEventListener("input", tilt); tilt(); }
  if ($("d")) { setupDistance(); $("d").addEventListener("input", distance); distance(); }
  if ($("t4t")) { setupT4(); $("t4t").addEventListener("input", t4); t4(); }
  if ($("sizeR")) { $("sizeR").addEventListener("input", size); size(); }
  bind("heatP", internalHeat); bind("heatR", internalHeat);
  bind("radT", radiator); bind("radN", radiator);
  bind("load", loadMass); bind("env", loadMass); bind("mass", loadMass);
  bind("selA", selective);
  bind("alpha", combined); bind("eta", combined); bind("eb", combined);
  bind("tiles", architectures);
  bind("mean", jensen); bind("spread", jensen);
  bind("mw", pumping); bind("dp", pumping); bind("dt", pumping); bind("pe", pumping);
  bind("tc", heatpump); bind("lift", heatpump); bind("cop", heatpump);

  const STORAGE = "physics-explorations:orbital-data-centers:article:mode";
  const MODES = ["read", "explore", "deeper"];
  function visibleAnchor() {
    const pad = 90;
    const nodes = [...document.querySelectorAll("main h1, main p, main figure, main .stage")];
    let best = document.querySelector("main h1"), bestDist = Infinity;
    for (const node of nodes) {
      const layer = node.closest(".layer");
      if (layer && getComputedStyle(layer).display === "none") continue;
      const rect = node.getBoundingClientRect();
      if (rect.height === 0) continue;
      const dist = Math.abs(rect.top - pad);
      if (dist < bestDist) { bestDist = dist; best = node; }
    }
    return best;
  }
  function applyMode(mode, persist) {
    if (!MODES.includes(mode)) mode = "read";
    const anchor = visibleAnchor();
    const offset = anchor.getBoundingClientRect().top;
    document.documentElement.dataset.mode = mode;
    document.querySelectorAll(".mode-switch button").forEach((btn) => {
      btn.setAttribute("aria-checked", btn.dataset.mode === mode ? "true" : "false");
    });
    document.querySelectorAll(".layer-explore details").forEach((d) => { d.open = mode === "explore"; });
    document.querySelectorAll(".layer-deeper details").forEach((d) => { d.open = mode === "deeper"; });
    if (mode !== "explore" && sim.playing) {
      sim.playing = false;
      if ($("simPlay")) $("simPlay").setAttribute("aria-pressed", "false");
    }
    if (persist) { try { localStorage.setItem(STORAGE, mode); } catch (e) {} }
    window.scrollBy(0, anchor.getBoundingClientRect().top - offset);
  }
  document.documentElement.dataset.js = "true";
  let start = "read";
  try { const saved = localStorage.getItem(STORAGE); if (MODES.includes(saved)) start = saved; } catch (e) {}
  document.querySelectorAll(".mode-switch button").forEach((btn) => {
    btn.addEventListener("click", () => applyMode(btn.dataset.mode, true));
  });
  applyMode(start, false);
})();
