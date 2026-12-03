/* Overview (hero): peta jalur internet dengan kartu kaca, bahasa visual sama dengan Device topology.
   Kiri = kartu ISP, tengah = router, kanan = VLAN yang keluar lewat tiap ISP. Kabel dan label dihitung dari ukuran kartu. */
const OV = {W: 1560, H: 400, sig: {}, on: {}, IC: {hypernet: "#FFCE00", indibiz: "#FF2DAE"}};
const ovS = (el, s) => { el.classList.remove("t2s-ok", "t2s-warn", "t2s-crit", "t2s-na"); el.classList.add("t2s-" + s); };

function buildTopo(){
  const root = $("#ov"), IC = OV.IC;
  const isp = k => `<div class="t2-g ov-isp" id="ov-${k}" style="--g:${IC[k]}">
    <span class="ov-spk"><svg viewBox="0 0 420 44" preserveAspectRatio="none" aria-hidden="true"><path class="a" id="ov-${k}-spa" fill="${IC[k]}"/><path class="l" id="ov-${k}-spl" stroke="${IC[k]}"/></svg></span>
    <div class="ov-top"><svg class="ov-globe" viewBox="-45 -36 90 80" aria-hidden="true">${T2ICON.globe()}</svg><span class="t2-nm">${k === "hypernet" ? "Hypernet" : "IndiBiz"}</span><span class="t2-pill"><i class="t2-st"></i><span id="ov-${k}-st"></span></span></div>
    <div class="ov-big" id="ov-${k}-dl">–</div>
    <div class="ov-sub"><span>↑ <b id="ov-${k}-ul">–</b></span><span id="ov-${k}-pr"></span></div>
    <span class="t2-bar ov-bar"><i id="ov-${k}-bar"></i></span>
    <div class="ov-sub"><span id="ov-${k}-cap"></span></div>
    <div class="ov-q"><i class="ov-qd" id="ov-${k}-qd"></i><span id="ov-${k}-q">measuring…</span></div></div>`;
  const cl = k => `<div class="t2-g ov-cl" id="ov-cl-${k}" style="--g:${IC[k]}"><div class="ov-clh"><i class="ov-dot" style="background:${IC[k]}"></i><span class="t2-kd" id="ov-cl-${k}-t"></span></div><div class="ov-pills" id="ov-cl-${k}-p"></div><div class="ov-note" id="ov-cl-${k}-n"></div></div>`;
  const lbl = KEYS.map(k => ["in", "out"].map(dir => `<span class="ov-lbl" id="ov-l-${k}-${dir}" style="border-color:${IC[k]}"></span>`).join("")).join("");
  root.innerHTML = `<div class="ov-view" id="ovview"><div class="ov-holder" id="ovholder"><div class="ov-stage" id="ovstage" style="width:${OV.W}px">
    <svg class="ov-lines" id="ovlines" aria-hidden="true"></svg>
    <div class="ov-col ov-l" id="ov-colL">${isp("hypernet")}${isp("indibiz")}</div>
    <div class="t2-g ov-rt" id="ov-rt" style="--g:#ff5fc8"><svg class="ov-rico" viewBox="-52 -46 104 92" style="--ic-dk:#7a2c63" aria-hidden="true">${T2ICON.router()}</svg>
      <span class="t2-kd">Router</span><div class="t2-nm" id="ov-rt-name"></div><div class="ov-sub" id="ov-rt-board"></div>
      <div class="ov-row"><span>CPU</span><b id="ov-rt-cpu"></b></div><span class="t2-bar ov-bar"><i id="ov-rt-cpub"></i></span>
      <div class="ov-row"><span>RAM</span><b id="ov-rt-mem"></b></div><span class="t2-bar ov-bar"><i id="ov-rt-memb"></i></span>
      <div class="ov-sub"><span>Uptime <b id="ov-rt-up"></b></span></div></div>
    <div class="ov-col ov-r" id="ov-colR">${cl("hypernet")}${cl("indibiz")}</div>${lbl}</div></div></div>`;
  root.addEventListener("click", e => { const b = e.target.closest(".ov-vp[data-v]"); if (b) openVlan(b.dataset.v); });
  if ("ResizeObserver" in window) new ResizeObserver(ovFit).observe($("#ovview"));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(ovLayout);
}

function ovFit(){
  const v = $("#ovview"); if (!v) return;
  const s = Math.min(Math.max(v.clientWidth / OV.W, .5), 1.15);
  $("#ovstage").style.transform = `scale(${s})`;
  const h = $("#ovholder"); h.style.width = OV.W * s + "px"; h.style.height = OV.H * s + "px";
}

/* ukuran kartu menentukan tinggi panggung dan titik sambung kabel */
function ovLayout(){
  const st = $("#ovstage"); if (!st) return;
  const W = OV.W, pad = 26, L = $("#ov-colL"), R = $("#ov-colR"), rt = $("#ov-rt");
  L.style.height = R.style.height = "auto";
  const H = Math.round(Math.max(L.offsetHeight, R.offsetHeight, rt.offsetHeight) + pad * 2);
  [L, R].forEach(c => { c.style.top = pad + "px"; c.style.height = (H - pad * 2) + "px"; });
  rt.style.top = Math.round((H - rt.offsetHeight) / 2) + "px";
  st.style.height = H + "px"; OV.H = H;
  const cy = (col, id) => { const e = $(id); return col.offsetTop + e.offsetTop + e.offsetHeight / 2; };
  const rtL = rt.offsetLeft, rtR = rtL + rt.offsetWidth, rc = rt.offsetTop + rt.offsetHeight / 2;
  const iR = L.offsetLeft + L.offsetWidth, cL = R.offsetLeft, m1 = (iR + rtL) / 2, m2 = (rtR + cL) / 2;
  let wires = "", pk = "";
  KEYS.forEach((k, i) => {
    const yi = cy(L, `#ov-${k}`), yc = cy(R, `#ov-cl-${k}`), yr = rc + (i ? 26 : -26), c = OV.IC[k];
    const geo = {in: [`M${iR} ${yi}C${m1} ${yi} ${m1} ${yr} ${rtL} ${yr}`, m1, (yi + yr) / 2], out: [`M${rtR} ${yr}C${m2} ${yr} ${m2} ${yc} ${cL} ${yc}`, m2, (yr + yc) / 2]};
    ["in", "out"].forEach((dir, j) => {
      const [d, lx, ly] = geo[dir], key = `${k}-${dir}`;
      wires += `<path class="ov-w glow" data-w="${key}" stroke="${c}" d="${d}"/><path class="ov-w" id="ov-w-${k}-${dir}" data-w="${key}" stroke="${c}" d="${d}"/>`;
      for (let n = 0; n < 2; n++) pk += `<g class="ov-pk" data-w="${key}"><circle r="3.5" fill="#fff" stroke="${c}" stroke-width="2.5"><animateMotion dur="${(2.8 + i * .3 + j * .2).toFixed(1)}s" begin="-${(n * 1.4 + i * .5 + j * .3).toFixed(1)}s" repeatCount="indefinite"${dir === "out" ? ' keyPoints="1;0" keyTimes="0;1" calcMode="linear"' : ""}><mpath href="#ov-w-${k}-${dir}"/></animateMotion></circle></g>`;
      const l = $(`#ov-l-${k}-${dir}`); l.style.left = lx + "px"; l.style.top = ly + "px";
    });
  });
  const svg = $("#ovlines");
  svg.setAttribute("width", W); svg.setAttribute("height", H); svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  svg.innerHTML = wires + pk;
  ovFit(); ovApply();
}
function ovApply(){
  document.querySelectorAll("#ov [data-w]").forEach(el => el.classList.toggle("on", !!OV.on[el.dataset.w]));
}

function ovSpark(k, hist){
  const a = $(`#ov-${k}-spa`), l = $(`#ov-${k}-spl`);
  if (!a || !hist || hist.length < 3) return;
  const i = k === "hypernet" ? 1 : 3, vals = hist.map(r => r[i] || 0), mx = Math.max(2e6, ...vals);
  const line = vals.map((v, n) => (n ? "L" : "M") + (n / (vals.length - 1) * 420).toFixed(1) + " " + (42 - v / mx * 34).toFixed(1)).join("");
  l.setAttribute("d", line); a.setAttribute("d", line + "L420 44L0 44Z");
}
function ovQuality(k, q){
  const t = $(`#ov-${k}-q`), dot = $(`#ov-${k}-qd`), x = q && q.data && q.data[k];
  if (!x){ t.textContent = q && q.error ? "quality n/a" : "measuring…"; dot.style.background = "#A596BC"; return; }
  if (x.latency == null){ t.textContent = "no reply to probes"; dot.style.background = "#FF7B7B"; return; }
  dot.style.background = x.loss >= 5 || x.latency >= 150 || x.jitter >= 40 ? "#FF7B7B" : x.loss >= 1 || x.latency >= 80 || x.jitter >= 20 ? "#FF9F43" : "#4ADE9F";
  t.textContent = `${nf0.format(x.latency)} ms · ${nf1.format(x.loss || 0)}% loss · jitter ${nf0.format(x.jitter || 0)} ms`;
}

function updTopo(d, first, p){
  let relayout = !!first;
  KEYS.forEach(k => {
    const x = d.isp[k], on = x.state === "aktif", st = STATE[x.state] || STATE.gangguan, IC = OV.IC[k];
    ovS($(`#ov-${k}`), on ? "ok" : x.state === "failover" ? "warn" : "crit");
    $(`#ov-${k}-st`).textContent = st.t;
    $(`#ov-${k}-dl`).textContent = "↓ " + rate(x.dl);
    $(`#ov-${k}-ul`).textContent = rate(x.ul);
    $(`#ov-${k}-pr`).textContent = x.probe_unknown && !x.probe_up && !x.probe_down ? "probes checking…" : `probes ${x.probe_up}/${x.probe_up + x.probe_down + (x.probe_unknown || 0)}`;
    const pct = Math.min(100, (x.dl || 0) / (x.cap || 100e6) * 100), bar = $(`#ov-${k}-bar`);
    bar.style.width = (on ? Math.max(pct, 1.5) : 0) + "%";
    bar.style.background = on && pct >= 85 ? "#FF7B7B" : on && pct >= 70 ? "#FF9F43" : IC;
    $(`#ov-${k}-cap`).textContent = `${on ? nf0.format(pct) : 0}% of ${rate(x.cap || 100e6)} capacity`;
    ovSpark(k, p && p.history); ovQuality(k, p && p.quality);

    const names = d.vlans.filter(v => v.eff === k), has = names.length > 0;
    const html = names.map(v => `<button type="button" class="ov-vp" data-v="${esc(v.key)}"><i style="background:${IC}"></i>${esc(v.label)}${v.pref !== v.eff ? "*" : ""}<b>${nf0.format(v.clients || 0)}</b></button>`).join("") || '<span class="ov-none">no VLANs use this path</span>';
    if (OV.sig[k] !== html){ OV.sig[k] = html; $(`#ov-cl-${k}-p`).innerHTML = html; relayout = true; }
    $(`#ov-cl-${k}-t`).textContent = `Via ${x.name} · ${has ? nf0.format(names.reduce((t, v) => t + (v.clients || 0), 0)) + " clients" : "no VLANs"}`;
    $(`#ov-cl-${k}-n`).textContent = names.some(v => v.pref !== v.eff) ? "* rerouted from its preferred ISP" : "";
    OV.on[k + "-in"] = on; OV.on[k + "-out"] = on && has;
    $(`#ov-l-${k}-in`).textContent = on ? "↓ " + rate(x.dl) : st.t;
    $(`#ov-l-${k}-out`).textContent = on && has ? "↑ " + rate(x.ul) : "idle";
    const w = (2.5 + Math.sqrt(Math.min(1, (x.dl || 0) / (x.cap || 100e6))) * 5).toFixed(1);
    ["in", "out"].forEach(dir => { const e = $(`#ov-w-${k}-${dir}`); if (e) e.style.strokeWidth = w; });
  });
  const s = d.system, cpu = s.cpu || 0, mt = s.mem_total, mf = s.mem_free, mp = mt ? Math.max(0, Math.min(100, (mt - (mf || 0)) / mt * 100)) : 0;
  $("#ov-rt-name").textContent = s.identity; $("#ov-rt-board").textContent = s.board || "";
  $("#ov-rt-cpu").textContent = nf0.format(cpu) + "%";
  $("#ov-rt-mem").textContent = mt ? `${bytes(mt - (mf || 0))} / ${bytes(mt)} · ${nf0.format(mp)}%` : "–";
  $("#ov-rt-up").textContent = s.uptime || "–";
  const cb = $("#ov-rt-cpub"), mb = $("#ov-rt-memb");
  cb.style.width = Math.max(1.5, Math.min(100, cpu)) + "%"; cb.style.background = cpu >= 80 ? "#FF7B7B" : cpu >= 60 ? "#FF9F43" : "#CDB9EB";
  mb.style.width = Math.max(1.5, mp) + "%"; mb.style.background = mp >= 90 ? "#FF7B7B" : mp >= 75 ? "#FF9F43" : "#CDB9EB";
  if (relayout) ovLayout(); else ovApply();
}
