// Home page: the flags of Karnataka, India and Thailand, waving gently side by side (WebGL).
(() => {
  const canvas = document.querySelector(".unity-canvas");
  if (!canvas) return;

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
    cv.width = 768; cv.height = 512;
    draw(cv.getContext("2d"), cv.width, cv.height);
    return cv;
  });

  const gl = canvas.getContext("webgl", { antialias: true, alpha: true, premultipliedAlpha: true });
  // The canvas is 5.2 by 1.3 units; each flag is 1.5 by 1. Keep in step with .unity-names in styles.css.
  const VIEW = [5.2, 1.3], FIRST = 0.85, STEP = 1.75;
  if (!gl) {
    canvas.width = 1040; canvas.height = 260;
    const flat = canvas.getContext("2d");
    art.forEach((image, i) => flat.drawImage(image, (FIRST - 0.75 + i * STEP) * 200, 30, 300, 200));
    return;
  }

  // Cloth: waves travel away from the left edge, where the flag is held; lighting comes from their slope.
  const shader = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const program = gl.createProgram();
  gl.attachShader(program, shader(gl.VERTEX_SHADER, `
    attribute vec2 uv;
    uniform vec2 centre, view;
    uniform float time, phase;
    varying vec2 vUv; varying vec3 vN;
    float cloth(vec2 p) {
      float hold = .75 * mix(.28, 1., smoothstep(-.75, .5, p.x));
      return hold * (.095 * sin(4.3 * p.x - 2.1 * time + 1.2 * p.y + phase)
                   + .034 * sin(7.6 * p.x - 3.1 * time - 2.4 * p.y + phase * 1.7)
                   + .014 * sin(6.5 * p.y + 3.4 * p.x - 1.6 * time)
                   + .009 * sin(17. * p.x + 5. * p.y - 4.3 * time + phase));
    }
    void main() {
      vec2 p = vec2((uv.x - .5) * 1.5, .5 - uv.y);
      float z = cloth(p), e = .004;
      vN = vec3((z - cloth(p + vec2(e, 0.))) / e, (z - cloth(p + vec2(0., e))) / e, 1.);
      vUv = uv;
      vec2 at = centre + (p + vec2(z * .1, z * .3)) / (1. - z * .4);
      gl_Position = vec4(at * 2. / view, 0., 1.);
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
  const u = Object.fromEntries(["centre", "view", "time", "phase"].map((n) => [n, gl.getUniformLocation(program, n)]));

  const NX = 60, NY = 32, points = [], index = [];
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

  const resize = () => {
    const dpr = Math.min(2, devicePixelRatio || 1);
    canvas.width = canvas.clientWidth * dpr; canvas.height = canvas.clientHeight * dpr;
    gl.viewport(0, 0, canvas.width, canvas.height);
  };
  resize();
  addEventListener("resize", resize);

  const speed = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0.4 : 0.8;
  function draw(now) {
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(u.view, ...VIEW);
    gl.uniform1f(u.time, (now / 1000) * speed);
    textures.forEach((tex, i) => {
      gl.uniform2f(u.centre, FIRST + i * STEP - VIEW[0] / 2, 0);
      gl.uniform1f(u.phase, i * 1.9);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.drawElements(gl.TRIANGLES, index.length, gl.UNSIGNED_SHORT, 0);
    });
  }

  // Animate only while the flags are on screen, to save battery
  let visible = false, raf = 0;
  const loop = (now) => { draw(now); raf = visible ? requestAnimationFrame(loop) : 0; };
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && !raf) raf = requestAnimationFrame(loop);
  }).observe(canvas);
})();
