/**
 * Standalone Transparent Flying Santa Overlay
 * - Pure transparent overlay (no sky, clouds, moon, snow, landscape, bg color, text, or audio)
 * - Smooth curved S-shaped cubic Bézier flight path from bottom-left to upper-right
 * - Gradually scales smaller for realistic depth
 * - Exits completely offscreen, pauses 3 seconds, repeats infinitely
 * - Flight duration: 11 seconds per journey (within 10-12s)
 * - Lightweight Canvas golden sparkling particle trail following the rear of the sleigh
 * - GPU-accelerated translate3d transforms & pointer-events: none
 */

(function () {
  "use strict";

  const FLIGHT_DURATION_MS = 11000; // 11 seconds per journey
  const PAUSE_DURATION_MS = 3000;   // 3-second pause before reappearing
  const MAX_PARTICLES = 120;        // Lightweight cap for silky 60fps mobile performance
  const SLEIGH_IMAGE_SRC = "santa-sleigh.png"; // Swap easily with a transparent animated WebP / WebM if desired

  function buildOverlayDOM() {
    const root = document.createElement("div");
    root.id = "santa-overlay";
    root.className = "santa-overlay-root";
    root.setAttribute("aria-hidden", "true");

    root.innerHTML = `
      <canvas class="santa-overlay-canvas" id="santa-overlay-canvas"></canvas>
      <div class="santa-overlay-actor" id="santa-overlay-actor">
        <div class="santa-overlay-bob">
          <svg
            class="santa-overlay-svg"
            id="santa-overlay-sleigh"
            viewBox="0 0 850 425"
            xmlns="http://www.w3.org/2000/svg"
            xmlns:xlink="http://www.w3.org/1999/xlink"
          >
            <defs>
              <mask id="so-body-mask">
                <rect width="850" height="425" fill="#FFFFFF" />
                <g fill="#000000">
                  <polygon points="292,254 322,262 316,276 264,319 235,316 274,270" />
                  <polygon points="354,226 382,218 408,224 404,258 368,274 344,254" />
                  <polygon points="454,183 482,190 472,208 424,236 402,230 434,194" />
                  <polygon points="508,162 536,154 560,164 552,190 518,204 496,188" />
                  <polygon points="600,126 626,132 618,150 578,175 556,168 584,138" />
                  <polygon points="646,106 674,98 694,110 684,136 654,146 636,130" />
                  <polygon points="732,84 758,90 746,104 708,128 688,122 716,92" />
                  <polygon points="776,64 804,56 828,68 824,96 794,102 772,84" />
                </g>
              </mask>

              <clipPath id="so-d1-hind"><polygon points="287,236 326,246 318,276 264,321 233,318 271,264" /></clipPath>
              <clipPath id="so-d1-front"><polygon points="348,212 384,207 409,220 406,260 366,277 340,256" /></clipPath>

              <clipPath id="so-d2-hind"><polygon points="449,166 485,176 474,209 424,239 398,233 430,190" /></clipPath>
              <clipPath id="so-d2-front"><polygon points="503,149 538,143 563,162 554,193 516,207 494,188" /></clipPath>

              <clipPath id="so-d3-hind"><polygon points="595,111 630,118 620,152 578,177 554,170 581,132" /></clipPath>
              <clipPath id="so-d3-front"><polygon points="641,94 676,88 697,108 686,138 652,149 634,130" /></clipPath>

              <clipPath id="so-d4-hind"><polygon points="727,70 762,78 748,106 708,130 685,124 712,86" /></clipPath>
              <clipPath id="so-d4-front"><polygon points="771,52 806,47 831,66 827,98 792,105 768,84" /></clipPath>
            </defs>

            <!-- 8 Articulated Galloping Reindeer Legs (nested SVG translate pivots) -->
            <g transform="translate(301, 245)"><g class="so-leg so-hind so-d1"><g transform="translate(-301, -245)"><image href="${SLEIGH_IMAGE_SRC}" xlink:href="${SLEIGH_IMAGE_SRC}" width="850" height="425" clip-path="url(#so-d1-hind)" /></g></g></g>
            <g transform="translate(365, 222)"><g class="so-leg so-front so-d1"><g transform="translate(-365, -222)"><image href="${SLEIGH_IMAGE_SRC}" xlink:href="${SLEIGH_IMAGE_SRC}" width="850" height="425" clip-path="url(#so-d1-front)" /></g></g></g>

            <g transform="translate(459, 175)"><g class="so-leg so-hind so-d2"><g transform="translate(-459, -175)"><image href="${SLEIGH_IMAGE_SRC}" xlink:href="${SLEIGH_IMAGE_SRC}" width="850" height="425" clip-path="url(#so-d2-hind)" /></g></g></g>
            <g transform="translate(518, 156)"><g class="so-leg so-front so-d2"><g transform="translate(-518, -156)"><image href="${SLEIGH_IMAGE_SRC}" xlink:href="${SLEIGH_IMAGE_SRC}" width="850" height="425" clip-path="url(#so-d2-front)" /></g></g></g>

            <g transform="translate(609, 119)"><g class="so-leg so-hind so-d3"><g transform="translate(-609, -119)"><image href="${SLEIGH_IMAGE_SRC}" xlink:href="${SLEIGH_IMAGE_SRC}" width="850" height="425" clip-path="url(#so-d3-hind)" /></g></g></g>
            <g transform="translate(656, 100)"><g class="so-leg so-front so-d3"><g transform="translate(-656, -100)"><image href="${SLEIGH_IMAGE_SRC}" xlink:href="${SLEIGH_IMAGE_SRC}" width="850" height="425" clip-path="url(#so-d3-front)" /></g></g></g>

            <g transform="translate(736, 77)"><g class="so-leg so-hind so-d4"><g transform="translate(-736, -77)"><image href="${SLEIGH_IMAGE_SRC}" xlink:href="${SLEIGH_IMAGE_SRC}" width="850" height="425" clip-path="url(#so-d4-hind)" /></g></g></g>
            <g transform="translate(786, 58)"><g class="so-leg so-front so-d4"><g transform="translate(-786, -58)"><image href="${SLEIGH_IMAGE_SRC}" xlink:href="${SLEIGH_IMAGE_SRC}" width="850" height="425" clip-path="url(#so-d4-front)" /></g></g></g>

            <!-- Main Santa, Sleigh, Gifts, Harnesses & Reindeer Bodies -->
            <image href="${SLEIGH_IMAGE_SRC}" xlink:href="${SLEIGH_IMAGE_SRC}" width="850" height="425" mask="url(#so-body-mask)" />
          </svg>
        </div>
      </div>
    `;

    document.body.appendChild(root);
    return root;
  }

  function cubicBezier(p0, p1, p2, p3, t) {
    const u = 1 - t;
    const tt = t * t;
    const uu = u * u;
    const uuu = uu * u;
    const ttt = tt * t;
    return uuu * p0 + 3 * uu * t * p1 + 3 * u * tt * p2 + ttt * p3;
  }

  function init() {
    if (document.getElementById("santa-overlay")) return;
    const root = buildOverlayDOM();
    const canvas = document.getElementById("santa-overlay-canvas");
    const actor = document.getElementById("santa-overlay-actor");
    const sleighEl = document.getElementById("santa-overlay-sleigh");
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let vw = window.innerWidth;
    let vh = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      vw = window.innerWidth;
      vh = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(vw * dpr));
      canvas.height = Math.max(1, Math.floor(vh * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();
    window.addEventListener("resize", resize);

    const particles = [];
    const goldPalette = [
      "255, 245, 196", // Champagne gold
      "255, 219, 96",  // Bright 24k gold
      "240, 192, 58",  // Classic gold
      "218, 165, 32",  // Deep metallic gold
      "255, 255, 255"  // Crisp sparkle glint
    ];

    function drawStarGlint(x, y, size, alpha, color) {
      ctx.save();
      ctx.translate(x, y);
      ctx.fillStyle = `rgba(${color}, ${alpha})`;
      ctx.shadowBlur = 8;
      ctx.shadowColor = "rgba(255, 210, 75, 0.8)";
      ctx.beginPath();
      ctx.moveTo(0, -size);
      ctx.quadraticCurveTo(size * 0.2, -size * 0.2, size, 0);
      ctx.quadraticCurveTo(size * 0.2, size * 0.2, 0, size);
      ctx.quadraticCurveTo(-size * 0.2, size * 0.2, -size, 0);
      ctx.quadraticCurveTo(-size * 0.2, -size * 0.2, 0, -size);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    function emitTrail(scale) {
      const rect = sleighEl.getBoundingClientRect();
      if (rect.width < 12) return;

      // Spawn directly behind the rear curved runner & gift edge of santa-sleigh.png
      const count = Math.random() > 0.4 ? 2 : 1;
      for (let i = 0; i < count; i++) {
        const px = rect.left + rect.width * (0.04 + Math.random() * 0.14);
        const py = rect.top + rect.height * (0.70 + Math.random() * 0.24);
        const isGlint = Math.random() > 0.8;
        particles.push({
          x: px,
          y: py,
          vx: (-0.8 - Math.random() * 1.45) * scale,
          vy: (0.18 + Math.random() * 0.9) * scale,
          life: 1,
          decay: 0.014 + Math.random() * 0.016,
          size: (isGlint ? 2.6 + Math.random() * 2.6 : 0.85 + Math.random() * 1.65) * Math.max(0.55, scale),
          isGlint,
          phase: Math.random() * Math.PI * 2,
          twinkleSpeed: 0.16 + Math.random() * 0.18,
          color: goldPalette[Math.floor(Math.random() * goldPalette.length)]
        });
      }

      if (particles.length > MAX_PARTICLES) {
        particles.splice(0, particles.length - MAX_PARTICLES);
      }
    }

    function renderParticles() {
      ctx.clearRect(0, 0, vw, vh);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.986;
        p.vy += 0.012;
        p.life -= p.decay;
        p.phase += p.twinkleSpeed;

        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }

        const twinkle = 0.55 + 0.45 * Math.sin(p.phase);
        // Smooth quadratic fade so the trail gradually dissolves away
        const alpha = Math.max(0, Math.min(0.85, p.life * p.life * twinkle * 0.9));
        const s = p.size * (0.35 + 0.65 * p.life);

        if (p.isGlint) {
          drawStarGlint(p.x, p.y, s, alpha, p.color);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, s, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${p.color}, ${alpha})`;
          ctx.shadowBlur = 5;
          ctx.shadowColor = "rgba(255, 212, 85, 0.55)";
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      }
    }

    // Smooth S-shaped diagonal flight path across the viewport
    function getPositionAt(t) {
      const baseW = vw <= 720 ? (vw <= 380 ? 145 : 160) : 340;
      const baseH = baseW * 0.5;

      const p0x = -baseW * 1.15;
      const p0y = vh + baseH * 0.55;

      // S-curve control points: sweeps right across lower sky, rises gracefully left-of-corner, exits top-right
      const p1x = vw * 0.44;
      const p1y = vh * 0.88;

      const p2x = vw * 0.46;
      const p2y = vh * 0.14;

      const p3x = vw + baseW * 0.9;
      const p3y = -baseH * 1.2;

      const x = cubicBezier(p0x, p1x, p2x, p3x, t);
      const y = cubicBezier(p0y, p1y, p2y, p3y, t);

      // Compute slight natural banking tilt from the S-curve tangent
      const eps = 0.008;
      const t2 = Math.min(1, t + eps);
      const nx = cubicBezier(p0x, p1x, p2x, p3x, t2);
      const ny = cubicBezier(p0y, p1y, p2y, p3y, t2);
      const rawDeg = (Math.atan2(ny - y, nx - x) * 180) / Math.PI;
      // Keep gentle tilt since santa-sleigh.png already angles diagonally upward
      const tiltDeg = Math.max(-7, Math.min(6, (rawDeg + 26) * 0.22));

      // Gradual realistic depth scaling (bigger close to bottom-left, smaller receding top-right)
      const scale = 1.06 - 0.62 * Math.pow(t, 0.92);

      // Soft opacity fade only at extreme offscreen entry/exit edges
      let opacity = 1;
      if (t < 0.05) opacity = t / 0.05;
      else if (t > 0.94) opacity = Math.max(0, (1 - t) / 0.06);

      return {
        x: x - baseW / 2,
        y: y - baseH / 2,
        scale,
        tiltDeg,
        opacity
      };
    }

    let cycleStart = performance.now();
    const totalCycleMs = FLIGHT_DURATION_MS + PAUSE_DURATION_MS;
    let rafId = null;

    function frame(now) {
      const elapsed = (now - cycleStart) % totalCycleMs;

      if (elapsed <= FLIGHT_DURATION_MS) {
        const t = elapsed / FLIGHT_DURATION_MS;
        const pos = getPositionAt(t);

        actor.style.opacity = pos.opacity.toFixed(3);
        actor.style.transform = `translate3d(${pos.x.toFixed(1)}px, ${pos.y.toFixed(1)}px, 0) scale(${pos.scale.toFixed(3)}) rotate(${pos.tiltDeg.toFixed(2)}deg)`;

        if (pos.opacity > 0.08) {
          emitTrail(pos.scale);
        }
      } else {
        // 3-second pause completely outside the screen while final sparkles fade away
        actor.style.opacity = "0";
        actor.style.transform = "translate3d(-1200px, -1200px, 0)";
      }

      renderParticles();
      rafId = window.requestAnimationFrame(frame);
    }

    rafId = window.requestAnimationFrame(frame);

    window.addEventListener("beforeunload", () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (root && root.parentNode) root.parentNode.removeChild(root);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
