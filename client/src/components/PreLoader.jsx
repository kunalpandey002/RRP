
import { useEffect, useRef } from "react";
import "../styles/Loader.css";

function Preloader() {
  const wrapRef = useRef(null);
  const bgRef = useRef(null);
  const fgRef = useRef(null);
  const flashRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const bg = bgRef.current;
    const fg = fgRef.current;
    const flash = flashRef.current;

    if (!wrap || !bg || !fg || !flash) return;

    const bx = bg.getContext("2d");
    const fx = fg.getContext("2d");

    const RM = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
    const TRACKS = [-5.6, 0, 7];
    const EXTRA = [[-1.9, 7.2], [2, 7], [5, 6.8], [-4.2, 7.3]];

    const T_A0 = 0.35;
    const T_A1 = 1.85;
    const T_B1 = 2.45;
    const T_C = 0.62;
    const T_DONE = 3.15;
    const T_END = 3.8;
    const NEAR = 0.7;

    const cam = { x: 3.2, y: 2.4 };

    let W = 0;
    let H = 0;
    let DPR = 1;
    let CX = 0;
    let CY = 0;
    let F = 1;
    let HZ = 5;
    let running = true;
    let frameId = null;
    let t0 = 0;
    let flashT = -1;
    let done = false;

    const mk = () => [
      new Path2D(),
      new Path2D(),
      new Path2D(),
      new Path2D()
    ];

    function resize() {
      DPR = Math.min(window.devicePixelRatio || 1, 1.5);

      const r = wrap.getBoundingClientRect();
      W = r.width;
      H = r.height;

      [bg, fg].forEach((canvas) => {
        canvas.width = Math.round(W * DPR);
        canvas.height = Math.round(H * DPR);
        canvas.style.width = W + "px";
        canvas.style.height = H + "px";
      });

      bx.setTransform(DPR, 0, 0, DPR, 0, 0);
      fx.setTransform(DPR, 0, 0, DPR, 0, 0);

      const land = W > H;

      CX = W * (land ? 0.86 : 0.7);
      CY = H * (land ? 0.5 : 0.42);
      F = land ? W * 0.82 : Math.min(H * 0.7, W * 1.5);

      HZ = clamp(F * 4.8 / (CX - 0.06 * W), 4.5, 14);
    }

    function zAt(t) {
      let u;

      if (t < T_A0) return 430;

      if (t < T_A1) {
        u = (t - T_A0) / (T_A1 - T_A0);
        return 430 - (430 - HZ) * (1 - (1 - u) ** 2);
      }

      if (t < T_B1) {
        u = (t - T_A1) / (T_B1 - T_A1);
        return HZ - 1.6 * u;
      }

      u = clamp((t - T_B1) / T_C, 0, 1);

      return (
        HZ - 1.6 -
        (HZ - 1.6 + 200) * Math.pow(u, 2.2)
      );
    }

    function addSeg(b, x1, y1, z1, x2, y2, z2) {
      if (z1 < NEAR && z2 < NEAR) return;

      let X1 = x1 - cam.x;
      let Y1 = y1 - cam.y;
      let X2 = x2 - cam.x;
      let Y2 = y2 - cam.y;

      let t;

      if (z1 < NEAR) {
        t = (NEAR - z1) / (z2 - z1);
        X1 += (X2 - X1) * t;
        Y1 += (Y2 - Y1) * t;
        z1 = NEAR;
      } else if (z2 < NEAR) {
        t = (NEAR - z2) / (z1 - z2);
        X2 += (X1 - X2) * t;
        Y2 += (Y1 - Y2) * t;
        z2 = NEAR;
      }

      const s1 = F / z1;
      const s2 = F / z2;
      const m = (z1 + z2) * 0.5;
      const p = b[m < 25 ? 0 : m < 70 ? 1 : m < 160 ? 2 : 3];

      p.moveTo(CX + X1 * s1, CY - Y1 * s1);
      p.lineTo(CX + X2 * s2, CY - Y2 * s2);
    }

    function stroke(ctx, paths, rgb, al, wd) {
      for (let i = 0; i < 4; i++) {
        const width = Array.isArray(wd) ? wd[i] : wd;

        ctx.strokeStyle = `rgba(${rgb},${al[i] * 0.26})`;
        ctx.lineWidth = width * 3.2;
        ctx.stroke(paths[i]);

        ctx.strokeStyle = `rgba(${rgb},${al[i]})`;
        ctx.lineWidth = width;
        ctx.stroke(paths[i]);
      }
    }

    function quad(ctx, pts, fill) {
      ctx.beginPath();

      pts.forEach((p, i) => {
        const z = Math.max(p[2], NEAR);
        const s = F / z;

        const px = CX + (p[0] - cam.x) * s;
        const py = CY - (p[1] - cam.y) * s;

        if (i) ctx.lineTo(px, py);
        else ctx.moveTo(px, py);
      });

      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
    }

    const sparks = Array.from({ length: 420 }, () => ({
      x: (Math.random() - 0.4) * 34,
      z: 2 + Math.pow(Math.random(), 1.6) * 250,
      ph: Math.random() * 6.28,
      amber: Math.random() < 0.1
    }));

    const rays = Array.from({ length: 52 }, () => ({
      a: Math.random() * 6.283,
      s: 0.5 + Math.random() * 0.9,
      p: Math.random()
    }));

    const NOSE = 12;
    const LOCO = 26;
    const COACH = 24;
    const L = 170;

    const prof = [
      [-1.45, .55], [-1.6, .9], [-1.6, 3.3],
      [-1.35, 3.95], [-.7, 4.2], [.7, 4.2],
      [1.35, 3.95], [1.6, 3.3], [1.6, .9],
      [1.45, .55]
    ];

    const vs = [];

    for (let i = 0; i <= 12; i++) {
      vs.push(NOSE * Math.pow(i / 12, 2));
    }

    for (let v = NOSE + 3; v < L - 0.1; v += 3) {
      vs.push(v);
    }

    for (let k = 0; k < 7; k++) {
      const bd = LOCO + k * COACH;
      if (bd < L) vs.push(bd - 0.35, bd + 0.35);
    }

    vs.push(L);
    vs.sort((a, b) => a - b);

    const secs = [];
    let prev = -1;

    vs.forEach((val) => {
      if (val - prev < 0.05) return;
      prev = val;

      const s = val < NOSE + 3
        ? Math.max(0.06, Math.pow(val / NOSE, 0.55))
        : 1;

      secs.push({
        v: val,
        pts: prof.map((p) => [
          p[0] * s,
          1.1 + (p[1] - 1.1) * s
        ])
      });
    });

    const wins = [[14.5, 18.5, 2.2, 3.1]];

    for (let k = 0; k < 6; k++) {
      const v0 = LOCO + k * COACH;

      for (let i = 0; i < 8; i++) {
        const a = v0 + 2.2 + i * 2.7;
        wins.push([a, a + 1.9, 2.2, 3.1]);
      }
    }

    function drawTrain(z0) {
      const nose = mk();
      const body = mk();
      const win = mk();
      const strip = mk();

      if (z0 + L > NEAR) {
        quad(fx, [
          [1.6, .9, z0 + NOSE],
          [1.6, 3.3, z0 + NOSE],
          [1.6, 3.3, z0 + L],
          [1.6, .9, z0 + L]
        ], "rgba(40,120,220,.10)");

        quad(fx, [
          [1.62, 2.2, z0 + NOSE],
          [1.62, 3.1, z0 + NOSE],
          [1.62, 3.1, z0 + L],
          [1.62, 2.2, z0 + L]
        ], "rgba(120,210,255,.10)");
      }

      for (let i = 0; i < secs.length; i++) {
        const s = secs[i];
        const z = z0 + s.v;
        const p = s.pts;
        const inNose = s.v < NOSE + 3;
        const target = inNose ? nose : body;

        for (let j = 0; j < p.length; j++) {
          const a = p[j];
          const b = p[(j + 1) % p.length];

          addSeg(target, a[0], a[1], z, b[0], b[1], z);
        }

        if (i + 1 < secs.length) {
          const q = secs[i + 1].pts;
          const zn = z0 + secs[i + 1].v;

          for (let j = 0; j < p.length; j++) {
            const lt = (j === 4 || j === 5) ? nose : target;

            addSeg(lt, p[j][0], p[j][1], z, q[j][0], q[j][1], zn);

            if (inNose || (j >= 5 && j <= 8)) {
              addSeg(
                target,
                p[j][0], p[j][1], z,
                q[(j + 1) % p.length][0],
                q[(j + 1) % p.length][1],
                zn
              );
            }
          }
        }
      }

      for (let i = 0; i < wins.length; i++) {
        const w = wins[i];
        const za = z0 + w[0];
        const zb = z0 + w[1];

        addSeg(win, 1.62, w[2], za, 1.62, w[2], zb);
        addSeg(win, 1.62, w[2], zb, 1.62, w[3], zb);
        addSeg(win, 1.62, w[3], zb, 1.62, w[3], za);
        addSeg(win, 1.62, w[3], za, 1.62, w[2], za);
      }

      for (let vv = NOSE; vv < L; vv += 12) {
        const ve = Math.min(vv + 12, L);

        addSeg(strip, 1.62, 1.75, z0 + vv, 1.62, 1.75, z0 + ve);
        addSeg(strip, 1.62, 1.55, z0 + vv, 1.62, 1.55, z0 + ve);
        addSeg(strip, -1.62, 1.75, z0 + vv, -1.62, 1.75, z0 + ve);
      }

      const pz = z0 + 20;

      addSeg(body, 0, 4.2, pz - 1.4, 0, 5.1, pz);
      addSeg(body, 0, 5.1, pz, 0, 4.2, pz + 1.4);
      addSeg(body, -0.6, 5.15, pz, 0.6, 5.15, pz);

      stroke(fx, body, "90,215,255", [.9, .7, .55, .5], 1);
      stroke(fx, nose, "200,244,255", [1, .98, .9, .85], 1.4);
      stroke(fx, win, "214,243,255", [1, .9, .75, .6], 1);
      stroke(fx, strip, "255,122,69", [1, .85, .7, .55], 1.5);

      if (z0 > NEAR) {
        const hx = CX + (0 - cam.x) * F / z0;
        const hy = CY - (1 - cam.y) * F / z0;
        const rad = Math.max(8, F * 0.9 / z0);

        const g = fx.createRadialGradient(hx, hy, 0, hx, hy, rad);
        g.addColorStop(0, "rgba(255,170,100,.95)");
        g.addColorStop(.35, "rgba(255,110,60,.4)");
        g.addColorStop(1, "rgba(255,80,40,0)");

        fx.fillStyle = g;
        fx.fillRect(hx - rad, hy - rad, rad * 2, rad * 2);
      }
    }

    function drawRays(t, rush) {
      if (RM || rush < 0.05) return;

      const R = Math.max(W, H) * 0.9;
      fx.lineWidth = 1.2;

      for (let i = 0; i < rays.length; i++) {
        const r = rays[i];
        const ph = (r.p + t * r.s * (0.6 + rush)) % 1;
        const d = Math.pow(ph, 2.2) * R;
        const len = d * (0.08 + 0.35 * rush);
        const cx = Math.cos(r.a);
        const cy = Math.sin(r.a);

        fx.strokeStyle = `rgba(160,225,255,${rush * 0.5 * ph})`;
        fx.beginPath();
        fx.moveTo(CX + cx * d, CY + cy * d);
        fx.lineTo(CX + cx * (d + len), CY + cy * (d + len));
        fx.stroke();
      }
    }

    function drawBg(t) {
      const c = bx;

      c.globalCompositeOperation = "source-over";

      const g = c.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, "#01030a");
      g.addColorStop(.5, "#06112a");
      g.addColorStop(1, "#171045");

      c.fillStyle = g;
      c.fillRect(0, 0, W, H);

      const rg = c.createRadialGradient(CX, CY, 0, CX, CY, Math.max(W, H) * .6);
      rg.addColorStop(0, "rgba(230,248,255,.8)");
      rg.addColorStop(.05, "rgba(130,220,255,.45)");
      rg.addColorStop(.22, "rgba(50,130,235,.17)");
      rg.addColorStop(1, "rgba(0,0,0,0)");

      c.fillStyle = rg;
      c.fillRect(0, 0, W, H);

      c.globalCompositeOperation = "lighter";

      const rv = clamp(t / 0.8, 0, 1);
      const zmax = 10 + (1 - Math.pow(1 - rv, 3)) * 430;

      const rails = mk();
      const ties = mk();
      const edge = mk();
      const wires = mk();
      const masts = mk();
      const lamps = [];

      for (let i = 0; i < TRACKS.length; i++) {
        const tx = TRACKS[i];

        for (let z = 0.6; z < zmax; z += 10) {
          const z2 = Math.min(z + 10, zmax);

          addSeg(rails, tx - .84, 0, z, tx - .84, 0, z2);
          addSeg(rails, tx + .84, 0, z, tx + .84, 0, z2);

          addSeg(edge, tx - 2.3, 0, z, tx - 2.3, 0, z2);
          addSeg(edge, tx + 2.3, 0, z, tx + 2.3, 0, z2);

          addSeg(wires, tx, 5.15, z, tx, 5.15, z2);
          addSeg(wires, tx, 6.15, z, tx, 6.15, z2);
        }

        for (let z = 1.2; z < Math.min(zmax, 230); z += 1.1 + z * 0.012) {
          addSeg(ties, tx - 1.3, 0, z, tx + 1.3, 0, z);
        }

        for (let z = 6; z < Math.min(zmax, 120); z += 8) {
          addSeg(wires, tx, 5.15, z, tx, 6.15, z);
        }
      }

      for (let i = 0; i < EXTRA.length; i++) {
        for (let z = 0.6; z < zmax; z += 10) {
          const z2 = Math.min(z + 10, zmax);

          addSeg(
            wires,
            EXTRA[i][0], EXTRA[i][1], z,
            EXTRA[i][0], EXTRA[i][1], z2
          );
        }
      }

      for (let k = 0; k < 16; k++) {
        const z = 12 + k * 30;
        if (z >= zmax) break;

        addSeg(masts, -2.8, 0, z, -2.8, 6.9, z);
        addSeg(masts, -2.8, 6.4, z, TRACKS[1], 6.15, z);
        addSeg(masts, -2.8, 6.4, z, TRACKS[0], 6.15, z);

        lamps.push([-2.8, 6.9, z]);
      }

      for (let k = 0; k < 7; k++) {
        const z = 24 + k * 60;
        if (z >= zmax) break;

        addSeg(masts, -6.5, 7.6, z, 8.5, 7.6, z);
        addSeg(masts, -6.5, 0, z, -6.5, 7.6, z);
        addSeg(masts, 8.5, 0, z, 8.5, 7.6, z);

        lamps.push([-6.5, 7.6, z], [8.5, 7.6, z], [1, 7.6, z]);
      }

      stroke(c, edge, "60,150,255", [.35, .28, .2, .14], 1);
      stroke(c, ties, "80,185,255", [.75, .55, .38, .26], [3, 2, 1.4, 1]);
      stroke(c, rails, "130,230,255", [1, .8, .6, .45], [2.6, 2, 1.5, 1.2]);
      stroke(c, wires, "170,225,255", [.6, .5, .4, .3], 1);
      stroke(c, masts, "90,215,255", [.7, .55, .4, .3], 1);

      for (let i = 0; i < lamps.length; i++) {
        const lm = lamps[i];
        if (lm[2] < NEAR) continue;

        const px = CX + (lm[0] - cam.x) * F / lm[2];
        const py = CY - (lm[1] - cam.y) * F / lm[2];
        const r = Math.max(1.5, F * 0.12 / lm[2]);

        c.fillStyle = "rgba(90,215,255,.16)";
        c.beginPath();
        c.arc(px, py, r * 5, 0, 6.283);
        c.fill();

        c.fillStyle = "rgba(150,235,255,.95)";
        c.beginPath();
        c.arc(px, py, r, 0, 6.283);
        c.fill();
      }

      for (let i = 0; i < sparks.length; i++) {
        const sp = sparks[i];
        if (sp.z > zmax) continue;

        const sx = CX + (sp.x - cam.x) * F / sp.z;
        const sy = CY + cam.y * F / sp.z;

        if (sx < -4 || sx > W + 4 || sy > H + 4) continue;

        const tw = 0.5 + 0.5 * Math.sin(t * 5 + sp.ph);
        const sz = clamp(F * 0.05 / sp.z, 1, 5);

        c.fillStyle = sp.amber
          ? `rgba(255,130,80,${(0.25 + 0.75 * tw) * (sp.z < 60 ? 1 : 0.5)})`
          : `rgba(130,225,255,${(0.25 + 0.75 * tw) * (sp.z < 60 ? 1 : 0.5)})`;

        c.fillRect(sx, sy, sz, sz);
      }
    }

    function loop(now) {
      if (!running) return;

      const t = (now - t0) / 1000;
      const z0 = zAt(t);
      const vel = Math.abs(zAt(t - 0.016) - z0) / 0.016;
      const rush = clamp(vel / 520, 0, 1);

      drawBg(t);

      fx.globalCompositeOperation = "destination-out";
      fx.fillStyle = "rgba(0,0,0,0.34)";
      fx.fillRect(0, 0, W, H);

      fx.globalCompositeOperation = "lighter";

      drawRays(t, rush);

      if (t >= T_A0 - 0.05 && z0 + L > NEAR) {
        drawTrain(z0);
      }

      const amp = RM ? 0 : (t > T_B1 ? 4 : 1.2) * rush * rush;

      fg.style.transform = amp > 0.05
        ? `translate3d(${(Math.random() - 0.5) * amp}px,${(Math.random() - 0.5) * amp}px,0)`
        : "";

      if (flashT < 0 && t > T_B1 && z0 <= 1.2) {
        flashT = t;
      }

      let f = 0;

      if (flashT >= 0) {
        const d = t - flashT;
        f = d < 0.08 ? d / 0.08 : Math.max(0, 1 - (d - 0.08) / 0.5);
      }

      flash.style.opacity = f * 0.9;

      if (t >= T_DONE && !done) {
        done = true;
        wrap.classList.add("out");
      }

      if (t >= T_END) {
        running = false;
        return;
      }

      frameId = requestAnimationFrame(loop);
    }

    function start() {
      resize();
      fx.clearRect(0, 0, W, H);

      fg.style.transform = "";
      flash.style.opacity = 0;

      wrap.classList.remove("out");

      done = false;
      flashT = -1;
      running = true;
      t0 = performance.now();

      frameId = requestAnimationFrame(loop);
    }

    const handleResize = () => {
      if (running) resize();
    };

    window.addEventListener("resize", handleResize);
    start();

    return () => {
      running = false;
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

 
return (
  <div className="holo-loader" ref={wrapRef}>
    <canvas ref={bgRef} className="holo-canvas"></canvas>

    <canvas
      ref={fgRef}
      className="holo-canvas holo-foreground"
    ></canvas>

    <div className="holo-vignette"></div>

    <div className="holo-copy">
      <div className="holo-brand">
        XERO.2 <span>RAILWAY</span>
      </div>

      <div className="holo-title">
        BEYOND THE TRACKS.
      </div>

      <div className="holo-subtitle">
        BEYOND EXPECTATIONS.
      </div>

      <div className="holo-divider"></div>

      <div className="holo-loading">
        INITIALIZING EXPERIENCE
        <span className="holo-loading-dots">...</span>
      </div>
    </div>

    <div className="holo-flash" ref={flashRef}></div>
  </div>
);

}

export default Preloader;
