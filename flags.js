// Home page: waving flags of Karnataka, India and Thailand, rising diya sparks.
(() => {
  if (!document.querySelector(".unity")) return;
  // Always animate; with the device's reduce-motion setting on, move at half speed instead of freezing
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0.5 : 1;
  const DPR = Math.min(2, window.devicePixelRatio || 1);

  // Flat flag artwork, drawn once into an offscreen canvas (the India chakra is redrawn as it turns)
  function paintFlag(kind, ctx, w, h, t) {
    if (kind === "india") {
      const b = h / 3;
      ctx.fillStyle = "#FF9933"; ctx.fillRect(0, 0, w, b + 1);
      ctx.fillStyle = "#FFFFFF"; ctx.fillRect(0, b, w, b + 1);
      ctx.fillStyle = "#138808"; ctx.fillRect(0, 2 * b, w, b);
      const r = b * 0.42, cx = w / 2, cy = h / 2;
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(t * 0.35);
      ctx.strokeStyle = "#000080"; ctx.fillStyle = "#000080";
      ctx.lineWidth = r * 0.12; ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke();
      ctx.lineWidth = r * 0.05;
      for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); ctx.stroke();
      }
      ctx.beginPath(); ctx.arc(0, 0, r * 0.17, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    } else if (kind === "karnataka") {
      ctx.fillStyle = "#FFCC00"; ctx.fillRect(0, 0, w, h / 2 + 1);
      ctx.fillStyle = "#E31E24"; ctx.fillRect(0, h / 2, w, h / 2);
    } else {
      const s = h / 6;
      ctx.fillStyle = "#A51931"; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#F4F5F8"; ctx.fillRect(0, s, w, 4 * s);
      ctx.fillStyle = "#2D2A4A"; ctx.fillRect(0, 2 * s, w, 2 * s);
    }
  }

  const flags = [...document.querySelectorAll("canvas[data-flag]")].map((cv, i) => {
    const cw = cv.width, ch = cv.height;
    cv.width = cw * DPR; cv.height = ch * DPR;
    const ctx = cv.getContext("2d"); ctx.scale(DPR, DPR);
    const pole = 10, fw = cw - pole - 26, fh = fw * 2 / 3;
    const tex = document.createElement("canvas");
    tex.width = Math.round(fw * DPR); tex.height = Math.round(fh * DPR);
    return { cv, ctx, kind: cv.dataset.flag, cw, ch, pole, fw, fh, tex, tctx: tex.getContext("2d"), phase: i * 1.7 };
  });

  function drawFlag(f, t) {
    const { ctx, cw, ch, pole, fw, fh, tex, tctx, kind } = f;
    ctx.clearRect(0, 0, cw, ch);
    // pole with a brass finial
    const px = 6, top = 14;
    const g = ctx.createLinearGradient(px, 0, px + pole, 0);
    g.addColorStop(0, "#8a6418"); g.addColorStop(.45, "#f3d98c"); g.addColorStop(1, "#7a5512");
    ctx.fillStyle = g; ctx.fillRect(px, top, pole, ch - top);
    const fg = ctx.createRadialGradient(px + pole / 2 - 3, top - 3, 1, px + pole / 2, top, 10);
    fg.addColorStop(0, "#fff3c4"); fg.addColorStop(1, "#a77a1c");
    ctx.fillStyle = fg; ctx.beginPath(); ctx.arc(px + pole / 2, top, 8, 0, Math.PI * 2); ctx.fill();

    // flat artwork into the texture
    tctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    paintFlag(kind, tctx, fw, fh, t);

    // cloth: slice the texture into thin columns and shift each on a travelling wave, pinned at the pole
    const x0 = px + pole, y0 = top + 4, step = 2;
    const wl = fw * 0.75, speed = 2.6, amp = fh * 0.075;
    for (let x = 0; x < fw; x += step) {
      const u = x / fw;
      const a = amp * Math.pow(u, 0.85);
      const ph = (x / wl) * Math.PI * 2 - t * speed + f.phase;
      const dy = a * Math.sin(ph) + a * 0.35 * Math.sin(ph * 2.1 + 1.3);
      const sx = x * DPR, sw = Math.min(step, fw - x) * DPR;
      ctx.drawImage(tex, sx, 0, sw, fh * DPR, x0 + x, y0 + dy, step + 0.6, fh);
      // light and shadow from the slope of the wave
      const slope = Math.cos(ph) * Math.pow(u, 0.85);
      ctx.fillStyle = slope > 0 ? `rgba(255,255,255,${0.16 * slope})` : `rgba(0,0,0,${-0.28 * slope})`;
      ctx.fillRect(x0 + x, y0 + dy, step + 0.6, fh);
    }
  }

  // Background: slow golden motes, like sparks rising from diyas
  const mc = document.querySelector(".unity .motes"), m = mc.getContext("2d");
  let motes = [];
  function sizeMotes() {
    mc.width = mc.clientWidth * DPR; mc.height = mc.clientHeight * DPR;
    motes = Array.from({ length: 70 }, () => ({
      x: Math.random() * mc.width, y: Math.random() * mc.height,
      r: (Math.random() * 1.8 + 0.6) * DPR, v: (Math.random() * 0.25 + 0.08) * DPR,
      d: Math.random() * Math.PI * 2, a: Math.random() * 0.5 + 0.25
    }));
  }
  function drawMotes(t) {
    m.clearRect(0, 0, mc.width, mc.height);
    for (const p of motes) {
      { p.y -= p.v; p.x += Math.sin(t + p.d) * 0.15 * DPR; if (p.y < -10) { p.y = mc.height + 10; p.x = Math.random() * mc.width; } }
      const tw = 0.6 + 0.4 * Math.sin(t * 2 + p.d);
      m.beginPath(); m.fillStyle = `rgba(255,214,130,${p.a * tw})`;
      m.shadowColor = "rgba(255,190,90,.9)"; m.shadowBlur = 8 * DPR;
      m.arc(p.x, p.y, p.r, 0, Math.PI * 2); m.fill();
    }
  }
  sizeMotes(); addEventListener("resize", sizeMotes);

  // Animate only while the section is on screen, to save battery
  const t0 = performance.now();
  let visible = true, running = false;
  function frame(now) {
    const t = ((now - t0) / 1000) * calm;
    flags.forEach((f) => drawFlag(f, t));
    drawMotes(t);
    if (visible) requestAnimationFrame(frame); else running = false;
  }
  function start() { if (!running) { running = true; requestAnimationFrame(frame); } }
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start(); })
      .observe(document.querySelector(".unity"));
  }
  start();
})();
