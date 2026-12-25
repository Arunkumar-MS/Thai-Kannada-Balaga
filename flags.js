// Home page: the silk flags of Karnataka, India and Thailand, drawn with WebGL.
// Scrolling through the section travels along the three, then pulls back to show them together.
(() => {
  const section = document.querySelector(".unity");
  if (!section) return;
  const journey = section.querySelector(".unity-journey");
  const stage = section.querySelector(".unity-stage");
  const canvas = section.querySelector(".unity-canvas");
  const names = [...section.querySelectorAll(".unity-names span")];
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Flat artwork, 3:2
  const paint = {
    karnataka(c, w, h) {
      c.fillStyle = "#FFCC00"; c.fillRect(0, 0, w, h / 2);
      c.fillStyle = "#E31E24"; c.fillRect(0, h / 2, w, h / 2);
    },
    india(c, w, h) {
      ["#FF9933", "#FFFFFF", "#138808"].forEach((colour, i) => { c.fillStyle = colour; c.fillRect(0, (i * h) / 3, w, h / 3 + 1); });
      const r = (h / 3) * 0.44;
      c.translate(w / 2, h / 2);
      c.strokeStyle = c.fillStyle = "#000080";
      c.lineWidth = r * 0.1; c.beginPath(); c.arc(0, 0, r, 0, Math.PI * 2); c.stroke();
      c.lineWidth = r * 0.045;
      for (let i = 0; i < 24; i++) {
        c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -r); c.stroke();
        c.rotate(Math.PI / 24);
        c.beginPath(); c.arc(0, -r * 0.92, r * 0.045, 0, Math.PI * 2); c.fill();
        c.rotate(Math.PI / 24);
      }
      c.beginPath(); c.arc(0, 0, r * 0.17, 0, Math.PI * 2); c.fill();
    },
    thailand(c, w, h) {
      c.fillStyle = "#A51931"; c.fillRect(0, 0, w, h);
      c.fillStyle = "#F4F5F8"; c.fillRect(0, h / 6, w, (h * 4) / 6);
      c.fillStyle = "#2D2A4A"; c.fillRect(0, h / 3, w, h / 3);
    },
  };
  const art = Object.values(paint).map((draw) => {
    const cv = document.createElement("canvas");
    cv.width = 1536; cv.height = 1024;
    draw(cv.getContext("2d"), cv.width, cv.height);
    return cv;
  });

  const gl = canvas.getContext("webgl", { antialias: true, alpha: true, premultipliedAlpha: true });
  if (calm || !gl) section.classList.add("is-still");
  if (!gl) {
    const row = document.createElement("div");
    row.className = "unity-flat";
    row.append(...art);
    stage.append(row);
    section.querySelector(".unity-names").remove();
    section.style.setProperty("--end", 1);
    section.style.setProperty("--p", 1);
    return;
  }

  // Cloth: waves travel away from the left edge, where the flag is held; lighting comes from their slope.
  const shader = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const program = gl.createProgram();
  gl.attachShader(program, shader(gl.VERTEX_SHADER, `
    attribute vec2 uv;
    uniform vec2 centre, cam, view, touch;
    uniform float time, phase, gust;
    varying vec2 vUv; varying vec3 vN;
    float cloth(vec2 p) {
      float hold = mix(.28, 1., smoothstep(-.75, .5, p.x));
      float d = distance(p, touch);
      return hold * (.095 * sin(4.3 * p.x - 2.1 * time + 1.2 * p.y + phase)
                   + .034 * sin(7.6 * p.x - 3.1 * time - 2.4 * p.y + phase * 1.7)
                   + .014 * sin(6.5 * p.y + 3.4 * p.x - 1.6 * time)
                   + .009 * sin(17. * p.x + 5. * p.y - 4.3 * time + phase))
           + gust * .06 * exp(-d * d * 7.) * sin(d * 13. - time * 7.);
    }
    void main() {
      vec2 p = vec2((uv.x - .5) * 1.5, .5 - uv.y);
      float z = cloth(p), e = .004;
      vN = vec3((z - cloth(p + vec2(e, 0.))) / e, (z - cloth(p + vec2(0., e))) / e, 1.);
      vUv = uv;
      vec2 at = centre + p + vec2(z * .12, z * .34) - cam;
      gl_Position = vec4(at * 2. / view, 0., 1. - z * .55);
    }`));
  gl.attachShader(program, shader(gl.FRAGMENT_SHADER, `
    precision mediump float;
    uniform sampler2D art;
    varying vec2 vUv; varying vec3 vN;
    void main() {
      vec3 n = normalize(vN), l = normalize(vec3(-.5, .5, .8));
      vec3 c = texture2D(art, vUv).rgb;
      float light = .3 + .92 * max(dot(n, l), 0.);
      float sheen = pow(max(dot(n, normalize(l + vec3(0., 0., 1.))), 0.), 36.);
      vec2 edge = min(vUv, 1. - vUv) * vec2(1.5, 1.);
      float hem = mix(.86, 1., smoothstep(.010, .013, min(edge.x, edge.y)));
      gl_FragColor = vec4(c * light * hem + sheen * .13, 1.);
    }`));
  gl.linkProgram(program);
  gl.useProgram(program);
  const u = Object.fromEntries(["centre", "cam", "view", "touch", "time", "phase", "gust"].map((n) => [n, gl.getUniformLocation(program, n)]));

  const NX = 90, NY = 48, points = [], index = [];
  for (let y = 0; y <= NY; y++) for (let x = 0; x <= NX; x++) points.push(x / NX, y / NY);
  for (let y = 0; y < NY; y++) for (let x = 0; x < NX; x++) {
    const i = y * (NX + 1) + x;
    index.push(i, i + 1, i + NX + 1, i + 1, i + NX + 2, i + NX + 1);
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(points), gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(index), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(gl.getAttribLocation(program, "uv"), 2, gl.FLOAT, false, 0, 0);
  const aniso = gl.getExtension("EXT_texture_filter_anisotropic");
  const textures = art.map((image) => {
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 4);
    return tex;
  });

  let W = 1, H = 1;
  const resize = () => {
    W = stage.clientWidth; H = stage.clientHeight;
    const dpr = Math.min(2, devicePixelRatio || 1);
    canvas.width = W * dpr; canvas.height = H * dpr;
    gl.viewport(0, 0, canvas.width, canvas.height);
  };
  resize();
  addEventListener("resize", resize);

  const ease = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const mix = (a, b, t) => a + (b - a) * t;
  const scrolled = () => {
    if (calm) return 1;
    const box = journey.getBoundingClientRect();
    return Math.min(1, Math.max(0, -box.top / (box.height - H)));
  };

  // A mouse stirs the cloth
  const pointer = { x: 0, y: 0, gust: 0, goal: 0 };
  stage.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    const box = stage.getBoundingClientRect();
    pointer.x = e.clientX - box.left; pointer.y = e.clientY - box.top; pointer.goal = 1;
  });
  stage.addEventListener("pointerleave", () => { pointer.goal = 0; });

  let p = scrolled();
  function draw(now) {
    const t = (now / 1000) * (calm ? 0.5 : 1);
    p += (scrolled() - p) * 0.12;
    const tall = W / H < 0.9; // phones: the flags are stacked and we travel down instead of across
    const aspect = W / H;
    const stop = ease(0.06, 0.3, p) + ease(0.38, 0.62, p); // 0 Karnataka, 1 India, 2 Thailand
    const end = ease(0.7, 0.94, p);
    const gap = tall ? 1.24 : 1.72;
    const near = Math.max(1 / 0.64, 1.5 / ((tall ? 0.88 : 0.72) * aspect));
    const far = tall ? Math.max((gap * 2 + 1.1) / 0.66, 1.5 / (0.8 * aspect)) : Math.max((gap * 2 + 1.5) / (0.88 * aspect), 1 / 0.5);
    const moving = Math.sin(Math.PI * (stop % 1));
    const viewH = mix(near * (1 + 0.16 * moving), far, end);
    const viewW = viewH * aspect;
    const along = mix(stop, 1, end);
    const drop = mix(tall ? 0 : 0.02, tall ? 0.055 : 0.04, end) * viewH; // keep clear of the tagline
    const camX = tall ? 0 : along * gap;
    const camY = (tall ? -along * gap : 0) + drop;
    const unit = H / viewH;
    pointer.gust += (pointer.goal - pointer.gust) * 0.06;

    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(u.cam, camX, camY);
    gl.uniform2f(u.view, viewW, viewH);
    gl.uniform1f(u.time, t);
    gl.uniform1f(u.gust, pointer.gust);
    textures.forEach((tex, i) => {
      const x = tall ? 0 : i * gap, y = tall ? -i * gap : 0;
      const left = W / 2 + (x - 0.75 - camX) * unit, top = H / 2 - (y - 0.5 - camY) * unit;
      const size = Math.max(16, unit * (tall ? 0.13 : 0.12));
      names[i].style.transform = `translate(${left}px, ${top + unit * 0.045}px) scale(${size / 40})`;
      if (left > W + 60 || left + 1.5 * unit < -60 || top < -60 || top - unit > H + 60) return;
      gl.uniform2f(u.centre, x, y);
      gl.uniform2f(u.touch, camX - x + (pointer.x - W / 2) / unit, camY - y - (pointer.y - H / 2) / unit);
      gl.uniform1f(u.phase, i * 1.9);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.drawElements(gl.TRIANGLES, index.length, gl.UNSIGNED_SHORT, 0);
    });
    section.style.setProperty("--p", p.toFixed(4));
    section.style.setProperty("--end", ease(0.82, 0.95, p).toFixed(3));
  }

  // Animate only while the stage is on screen, to save battery
  let visible = false, raf = 0;
  const loop = (now) => { draw(now); raf = visible ? requestAnimationFrame(loop) : 0; };
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && !raf) raf = requestAnimationFrame(loop);
  }).observe(stage);
})();
