/*
 * gold.js — ご依頼ページの金色の粒子
 *  画面のふちにだけ細かな粒子を漂わせ、波紋（js/ripple.js）が届くと、ふわりと明るくなって外へ流れる。
 *  文章のある中央には出さない。
 *
 *  - 外部通信なし。WebGL で canvas に描くだけ。使えない環境では何も出さない（波紋はそのまま）
 *  - タブが裏にある間は止める。「視差効果を減らす」設定では動かない一枚絵にする
 */
(function () {
  "use strict";
  var canvas = document.querySelector(".gold");
  if (!canvas) return;
  var gl = canvas.getContext("webgl", { alpha: true, antialias: false, depth: false, powerPreference: "low-power" });
  if (!gl) return;

  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var SLOTS = 8;      // 同時に広がる輪の数
  var COUNT = window.innerWidth < 700 ? 2600 : 7000;

  var VS =
    "attribute vec4 a; attribute vec2 b;" +
    "uniform vec4 uDrop[8]; uniform vec2 uView; uniform float uT, uDpr, uLight, uBand;" +
    "varying float vA; varying float vB;" +
    "void main(){" +
    // a.x：ふちのどこか　a.y：内側への深さ（ふちに近いほど多い）
    " float w = uView.x, h = uView.y; float per = a.x * (2. * w + 2.6 * h) ; vec2 p, o; float dep = pow(a.y, 1.9);" +
    " float side = uBand, tb = min(uBand, h * .13);" +
    " if (per < 1.3 * h) { p = vec2(dep * side, per / 1.3); o = vec2(-1., 0.); }" +
    " else if (per < 2.6 * h) { p = vec2(w - dep * side, per / 1.3 - h); o = vec2(1., 0.); }" +
    " else if (per < 2.6 * h + w) { p = vec2(per - 2.6 * h, dep * tb); o = vec2(0., -1.); }" +
    " else { p = vec2(per - 2.6 * h - w, h - dep * tb); o = vec2(0., 1.); }" +
    " p += 9. * vec2(sin(uT * .31 + a.z * 41. + p.y * .01), cos(uT * .27 + a.w * 53. + p.x * .01));" +
    " p.y = mod(p.y - uT * (2. + 5. * a.w), h);" +
    // 波が届いたところを明るくする
    " float g = 0.; for (int i = 0; i < 8; i++) { vec4 d = uDrop[i]; float t = uT - d.z; if (t > 0. && t < 9.) {" +
    "  float r = length(p - d.xy * uView); float f = (t * d.w * w - r) / (90. + .10 * w); g += exp(-f * f * (f < 0. ? 2.4 : .35)) * exp(-t * .10); } }" +
    " g = min(g, 1.6); p += o * g * (6. + 16. * a.w) * (.4 + a.z);" +
    " float bokeh = step(.978, b.y);" +
    " gl_Position = vec4(p.x / w * 2. - 1., 1. - p.y / h * 2., 0., 1.);" +
    " gl_PointSize = uDpr * mix(1.5 + 2.4 * a.z * a.z, 10. + 15. * a.z, bokeh);" +
    " float tw = .6 + .4 * sin(uT * (1. + 2. * a.w) + a.z * 60.);" +
    " vA = tw * (.42 + 1.25 * g) * mix(1., .22, bokeh) * (.4 + .6 * a.w) * (1. - .55 * dep);" +
    " vB = bokeh; }";
  var FS =
    "precision mediump float; varying float vA; varying float vB; uniform float uLight;" +
    "void main(){ float r = length(gl_PointCoord - .5) * 2.; if (r > 1.) discard;" +
    " float s = mix(exp(-r * r * 2.6), 1. - smoothstep(.1, 1., r), vB) * (1. - smoothstep(.8, 1., r));" +
    " vec3 c = mix(vec3(1., .85, .52), vec3(.70, .50, .13), uLight);" +
    " float al = vA * s; gl_FragColor = vec4(c * al, al * mix(.2, 1., uLight)); }";

  function shader(type, src) {
    var s = gl.createShader(type);
    gl.shaderSource(s, src); gl.compileShader(s);
    return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
  }
  var vs = shader(gl.VERTEX_SHADER, VS), fs = shader(gl.FRAGMENT_SHADER, FS);
  if (!vs || !fs) return;
  var pr = gl.createProgram();
  gl.attachShader(pr, vs); gl.attachShader(pr, fs); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
  gl.useProgram(pr);

  var n = COUNT, data = new Float32Array(n * 6);
  for (var i = 0; i < n; i++) {
    for (var k = 0; k < 4; k++) data[i * 6 + k] = Math.random();
    data[i * 6 + 4] = 0;
    data[i * 6 + 5] = Math.random();
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
  var la = gl.getAttribLocation(pr, "a"), lb = gl.getAttribLocation(pr, "b");
  gl.enableVertexAttribArray(la); gl.vertexAttribPointer(la, 4, gl.FLOAT, false, 24, 0);
  gl.enableVertexAttribArray(lb); gl.vertexAttribPointer(lb, 2, gl.FLOAT, false, 24, 16);
  function u(name) { return gl.getUniformLocation(pr, name); }
  var uDrop = u("uDrop[0]"), uView = u("uView"), uT = u("uT"), uDpr = u("uDpr"), uBand = u("uBand"), uLight = u("uLight");
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  var drops = new Float32Array(SLOTS * 4), slot = 0, clock = 0, last = 0, frame = 0;
  for (var q = 0; q < SLOTS; q++) drops[q * 4 + 2] = -100;

  function size() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = canvas.clientWidth, h = canvas.clientHeight;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(uView, w, h);
    gl.uniform1f(uDpr, dpr);
    // 本文（最大1040px）の外側だけ。狭い画面では、ふちの細い帯にする
    gl.uniform1f(uBand, Math.max(w < 700 ? 20 : 40, (w - 1040) / 2 + 6));
  }
  function theme() { gl.uniform1f(uLight, document.documentElement.getAttribute("data-theme") === "light" ? 1 : 0); }
  function draw() {
    gl.uniform4fv(uDrop, drops);
    gl.uniform1f(uT, clock);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.POINTS, 0, n);
  }
  function loop(t) {
    frame = window.requestAnimationFrame(loop);
    clock += last ? Math.min((t - last) / 1000, 0.1) : 0;
    last = t;
    draw();
  }
  function start() { if (!frame) { last = 0; frame = window.requestAnimationFrame(loop); } }
  function stop() { if (frame) window.cancelAnimationFrame(frame); frame = 0; }
  function add(x, y, at, speed) { drops.set([x, y, at, speed], slot * 4); slot = (slot + 1) % SLOTS; }

  size(); theme();
  document.addEventListener("yy-themechange", function () { theme(); if (reduce) draw(); });
  var timer = 0;
  window.addEventListener("resize", function () {
    window.clearTimeout(timer);
    timer = window.setTimeout(function () { size(); if (reduce) draw(); }, 150);
  });
  canvas.addEventListener("webglcontextlost", function () { stop(); canvas.style.display = "none"; });

  if (reduce) {
    add(0.5, 0.45, -2.4, 0.2); add(0.42, 0.55, -3.4, 0.2);
    draw();
    return;
  }
  document.addEventListener("yy-drop", function (e) { add(e.detail.x, e.detail.y, clock, e.detail.speed); });
  document.addEventListener("visibilitychange", function () { if (document.hidden) stop(); else start(); });
  start();
})();
