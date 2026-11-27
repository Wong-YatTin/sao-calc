/* 本地 item-model renderer：使用 build-render-assets.mjs 打包嘅 model JSON + texture data URL。
   改自 saominecraft.com 公開 chunk 3783-... 入面嘅 WebGL renderer（module 19163），
   去掉 React／遠端 fetch，改為離線可用。 */
(function () {
  "use strict";

  const rad = (d) => d * Math.PI / 180;
  const assets = () => window.SAO_RENDER_ASSETS || { models: {}, textures: {} };

  const FACE = {
    n: (x0, y0, z0, x1, y1) => [[x1, y1, z0], [x0, y1, z0], [x0, y0, z0], [x1, y0, z0]],
    s: (x0, y0, z0, x1, y1, z1) => [[x0, y1, z1], [x1, y1, z1], [x1, y0, z1], [x0, y0, z1]],
    e: (x0, y0, z0, x1, y1, z1) => [[x1, y1, z1], [x1, y1, z0], [x1, y0, z0], [x1, y0, z1]],
    w: (x0, y0, z0, x1, y1, z1) => [[x0, y1, z0], [x0, y1, z1], [x0, y0, z1], [x0, y0, z0]],
    u: (x0, y0, z0, x1, y1, z1) => [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]],
    d: (x0, y0, z0, x1, y1, z1) => [[x0, y0, z1], [x1, y0, z1], [x1, y0, z0], [x0, y0, z0]],
  };

  function rotatePoint(p, pivot, rx, ry, rz) {
    let [x, y, z] = [p[0] - pivot[0], p[1] - pivot[1], p[2] - pivot[2]];
    if (rx) { const c = Math.cos(rad(rx)), s = Math.sin(rad(rx)); [y, z] = [y * c - z * s, y * s + z * c]; }
    if (ry) { const c = Math.cos(rad(ry)), s = Math.sin(rad(ry)); [x, z] = [x * c + z * s, -x * s + z * c]; }
    if (rz) { const c = Math.cos(rad(rz)), s = Math.sin(rad(rz)); [x, y] = [x * c - y * s, x * s + y * c]; }
    return [x + pivot[0], y + pivot[1], z + pivot[2]];
  }

  function buildGeometry(model) {
    const groups = new Map();
    const lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
    for (const el of model.el || []) {
      const [x0, y0, z0] = el.a || [], [x1, y1, z1] = el.b || [];
      const rot = el.r;
      const expand = !!(rot && rot[6]);
      for (const face of Object.keys(el.f || {})) {
        const g = el.f[face];
        if (!g || g.length < 5) continue;
        const tex = g[4];
        const turn = ((g[5] == null ? 0 : g[5]) / 90) | 0;
        const uv = [[g[0], g[1]], [g[2], g[1]], [g[2], g[3]], [g[0], g[3]]];
        let corners = FACE[face] ? FACE[face](x0, y0, z0, x1, y1, z1) : [];
        if (corners.length !== 4) continue;
        if (rot) {
          const pivot = [rot[0], rot[1], rot[2]];
          corners = corners.map((p) => {
            let q = p;
            if (expand) {
              const k = 1 / Math.max(0.1, Math.cos(rad(Math.max(Math.abs(rot[3]), Math.abs(rot[4]), Math.abs(rot[5])))));
              q = [
                rot[3] ? q[0] : pivot[0] + (q[0] - pivot[0]) * k,
                rot[4] ? q[1] : pivot[1] + (q[1] - pivot[1]) * k,
                rot[5] ? q[2] : pivot[2] + (q[2] - pivot[2]) * k,
              ];
            }
            return rotatePoint(q, pivot, rot[3], rot[4], rot[5]);
          });
        }
        const [A, B, C] = corners;
        let nx = B[0] - A[0], ny = B[1] - A[1], nz = B[2] - A[2];
        const sx = C[0] - B[0], sy = C[1] - B[1], sz = C[2] - B[2];
        let kx = ny * sz - nz * sy, ky = nz * sx - nx * sz, kz = nx * sy - ny * sx;
        const len = Math.hypot(kx, ky, kz) || 1;
        kx = -kx / len; ky = -ky / len; kz = -kz / len;
        const shade = el.sh === 0 ? 1 : Math.min(1, kx * kx * 0.6 + kz * kz * 0.8 + (ky > 0 ? ky * ky : ky * ky * 0.5));
        const uvs = [0, 1, 2, 3].map((i) => uv[(i - turn + 4) % 4]);
        let arr = groups.get(tex);
        if (!arr) groups.set(tex, arr = []);
        for (const i of [0, 3, 2, 0, 2, 1]) {
          const p = corners[i];
          arr.push(p[0] - 8, p[1] - 8, p[2] - 8, uvs[i][0] / 16, uvs[i][1] / 16, shade);
          for (let d = 0; d < 3; d++) {
            lo[d] = Math.min(lo[d], p[d] - 8);
            hi[d] = Math.max(hi[d], p[d] - 8);
          }
        }
      }
    }
    if (!groups.size || !isFinite(lo[0])) return null;
    const center = [(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, (lo[2] + hi[2]) / 2];
    const radius = Math.max(0.5, Math.hypot(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]) / 2);
    return {
      groups: Array.from(groups, ([tex, data]) => ({ tex, data: new Float32Array(data) })),
      center, radius,
    };
  }

  class GLRenderer {
    constructor(canvas, gl) {
      this.images = new Map();
      this.glTex = new Map();
      this.lost = false;
      this.canvas = canvas;
      this.gl = gl;
      const shader = (type, src) => {
        const s = gl.createShader(type);
        gl.shaderSource(s, src);
        gl.compileShader(s);
        return s;
      };
      const prog = gl.createProgram();
      gl.attachShader(prog, shader(gl.VERTEX_SHADER,
        "attribute vec3 a_pos; attribute vec2 a_uv; attribute float a_shade;\n" +
        "uniform mat4 u_m; varying vec2 v_uv; varying float v_shade;\n" +
        "void main(){ gl_Position = u_m * vec4(a_pos,1.0); v_uv = a_uv; v_shade = a_shade; }"));
      gl.attachShader(prog, shader(gl.FRAGMENT_SHADER,
        "precision mediump float;\n" +
        "uniform sampler2D u_tex; varying vec2 v_uv; varying float v_shade;\n" +
        "void main(){ vec4 c = texture2D(u_tex,v_uv); if(c.a<0.1) discard; float s=0.35+0.65*v_shade; gl_FragColor=vec4(c.rgb*s*c.a,c.a); }"));
      gl.linkProgram(prog);
      this.prog = prog;
      this.loc = {
        pos: gl.getAttribLocation(prog, "a_pos"),
        uv: gl.getAttribLocation(prog, "a_uv"),
        shade: gl.getAttribLocation(prog, "a_shade"),
        m: gl.getUniformLocation(prog, "u_m"),
        tex: gl.getUniformLocation(prog, "u_tex"),
      };
      canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); this.lost = true; });
    }

    image(name) {
      let p = this.images.get(name);
      if (p) return p;
      p = new Promise((resolve) => {
        const src = assets().textures[name];
        if (!src) return resolve(null);
        const img = new Image();
        img.decoding = "async";
        img.onload = () => resolve(img);
        img.onerror = () => resolve(null);
        img.src = src;
      });
      this.images.set(name, p);
      return p;
    }

    texture(name, img) {
      const gl = this.gl;
      let tex = this.glTex.get(name);
      if (tex) return tex;
      tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      this.glTex.set(name, tex);
      if (this.glTex.size > 400) {
        const k = this.glTex.keys().next().value;
        gl.deleteTexture(this.glTex.get(k));
        this.glTex.delete(k);
      }
      return tex;
    }

    async prepare(model) {
      const mesh = buildGeometry(model);
      if (!mesh) return null;
      const imgs = await Promise.all((model.tex || []).map((n) => this.image(n)));
      if (this.lost) return null;
      const gl = this.gl;
      const buffers = [], textures = [], counts = [], texIndex = [];
      for (const group of mesh.groups) {
        const img = imgs[group.tex], name = (model.tex || [])[group.tex];
        if (!img || !name) continue;
        const buf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER, group.data, gl.STATIC_DRAW);
        buffers.push(buf);
        textures.push(this.texture(name, img));
        counts.push(group.data.length / 6);
        texIndex.push(group.tex);
      }
      return buffers.length ? { mesh, buffers, textures, counts, texIndex } : null;
    }

    release(prepared) {
      for (const b of prepared.buffers) if (b) this.gl.deleteBuffer(b);
    }

    draw(prepared, target, view) {
      if (this.lost) return false;
      const gl = this.gl;
      const w = target.width, h = target.height;
      if (!w || !h) return false;
      if (this.canvas.width !== w || this.canvas.height !== h) {
        this.canvas.width = w; this.canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.enable(gl.DEPTH_TEST);
      gl.enable(gl.CULL_FACE);
      gl.cullFace(gl.BACK);
      gl.useProgram(this.prog);

      const { center, radius } = prepared.mesh;
      const zoom = (view && view.zoom) || 1;
      const c = zoom / (1.02 * radius);
      const yaw = (view && view.yaw) || 0, pitch = (view && view.pitch) || 0;
      const cy = Math.cos(rad(yaw)), sy = Math.sin(rad(yaw));
      const cp = Math.cos(rad(pitch)), sp = Math.sin(rad(pitch));
      const aspect = w / h;
      const g = aspect >= 1 ? c / aspect : c;
      const p = aspect >= 1 ? c : c * aspect;
      const E = 1 / (2.2 * radius);
      const m = new Float32Array([
        cy * g, sp * sy * p, -(-cp * sy * E), 0,
        0, cp * p, -(sp * E), 0,
        sy * g, -sp * cy * p, -(cp * cy * E), 0,
        0, 0, 0, 1,
      ]);
      m[12] = -(m[0] * center[0] + m[4] * center[1] + m[8] * center[2]);
      m[13] = -(m[1] * center[0] + m[5] * center[1] + m[9] * center[2]);
      m[14] = -(m[2] * center[0] + m[6] * center[1] + m[10] * center[2]);
      gl.uniformMatrix4fv(this.loc.m, false, m);
      gl.uniform1i(this.loc.tex, 0);

      for (let i = 0; i < prepared.buffers.length; i++) {
        gl.bindBuffer(gl.ARRAY_BUFFER, prepared.buffers[i]);
        gl.enableVertexAttribArray(this.loc.pos);
        gl.vertexAttribPointer(this.loc.pos, 3, gl.FLOAT, false, 24, 0);
        gl.enableVertexAttribArray(this.loc.uv);
        gl.vertexAttribPointer(this.loc.uv, 2, gl.FLOAT, false, 24, 12);
        gl.enableVertexAttribArray(this.loc.shade);
        gl.vertexAttribPointer(this.loc.shade, 1, gl.FLOAT, false, 24, 20);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, prepared.textures[i]);
        gl.drawArrays(gl.TRIANGLES, 0, prepared.counts[i]);
      }
      const ctx = target.getContext("2d");
      if (!ctx) return false;
      ctx.clearRect(0, 0, w, h);
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(this.canvas, 0, 0);
      return true;
    }
  }

  let instance = null, unavailable = false;
  function getRenderer() {
    if (instance && !instance.lost) return instance;
    if (unavailable) return null;
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: true, preserveDrawingBuffer: false });
      if (!gl) { unavailable = true; return null; }
      instance = new GLRenderer(canvas, gl);
      return instance;
    } catch (e) { unavailable = true; return null; }
  }

  function defaultView(model) {
    return model && model.flat ? { yaw: 0, pitch: 0, zoom: 1 } : { yaw: -35, pitch: 18, zoom: 1 };
  }

  const dataUrlCache = new Map();
  const preparedCache = new Map();

  async function render(stem, size, opts) {
    size = size || 52;
    const exact = !!(opts && opts.exact);
    const key = stem + "|" + size + "|" + (exact ? "e" : "d");
    if (dataUrlCache.has(key)) return dataUrlCache.get(key);
    const model = assets().models[stem];
    if (!model) return null;
    const r = getRenderer();
    if (!r) return null;
    let prepared = preparedCache.get(stem);
    if (!prepared) {
      prepared = await r.prepare(model);
      if (!prepared) return null;
      preparedCache.set(stem, prepared);
      if (preparedCache.size > 300) {
        const k = preparedCache.keys().next().value;
        r.release(preparedCache.get(k));
        preparedCache.delete(k);
      }
    }
    const px = exact ? Math.round(size) : Math.round(size * Math.min(2, window.devicePixelRatio || 1) * 2);
    const out = document.createElement("canvas");
    out.width = out.height = px;
    if (!r.draw(prepared, out, defaultView(model))) return null;
    const url = out.toDataURL("image/png");
    dataUrlCache.set(key, url);
    return url;
  }

  async function fill(el) {
    if (!el || el.dataset.renderDone) return;
    const stem = el.dataset.renderStem;
    if (!stem) return;
    const size = Number(el.dataset.renderSize || 52);
    // Mark before awaiting: MutationObserver would otherwise re-fill the same
    // element many times, and the innerHTML write would keep the loop alive.
    el.dataset.renderDone = "1";
    el.removeAttribute("data-render-stem");
    const url = await render(stem, size);
    if (!url) return;
    const alt = el.getAttribute("title") || "";
    el.innerHTML = '<img src="' + url + '" alt="' + alt.replace(/"/g, "&quot;") + '" width="' + size + '" height="' + size + '" style="width:100%;height:100%;object-fit:contain">';
  }

  function hydrate(root) {
    const scope = root || document;
    if (!scope.querySelectorAll) return;
    scope.querySelectorAll("[data-render-stem]").forEach(fill);
  }

  function observe() {
    if (!document.body) return;
    hydrate(document);
    const mo = new MutationObserver(() => hydrate(document));
    mo.observe(document.body, { childList: true, subtree: true });
  }

  window.SAO_RENDERER = { render, hydrate, observe };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", observe);
  else observe();
})();
