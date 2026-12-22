// Drawing only. All stress values come from stress.js.
// SVG y increases downward, which matches "positive shear is plotted downward".
function drawMohr(sx, sy, txy, theta) {
  const r = analyseStress(sx, sy, txy, theta);
  const lo = Math.min(0, r.s2), hi = Math.max(0, r.s1);     // keep the tau axis in view
  const k = Math.min(360 / ((hi - lo) || 1), 260 / ((2 * r.R) || 1)); // same scale both ways
  const X = s => 70 + (s - lo) * k;
  const Y = t => 200 + t * k;

  const line = (x1, y1, x2, y2, colour) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${colour}" stroke-width="1.5"/>`;
  const text = (x, y, words, anchor = 'start') =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="13">${words}</text>`;
  const dot = (s, t, name, colour) =>
    `<circle cx="${X(s)}" cy="${Y(t)}" r="5" fill="${colour}"/>` + text(X(s) + 7, Y(t) - 7, name);

  // arc showing the angle 2θ, from line CX to line CN
  let arc = '';
  if (r.R > 1e-9) {
    for (let i = 0; i <= 90; i++) {
      const p = analyseStress(sx, sy, txy, theta * i / 90);
      arc += `${X(r.avg) + 30 * (p.sn - r.avg) / r.R},${Y(0) + 30 * p.tn / r.R} `;
    }
  }

  document.getElementById('mohr').innerHTML =
    line(20, Y(0), 480, Y(0), '#555') + text(495, Y(0) - 8, 'σ (MPa)', 'end') +
    line(X(0), 30, X(0), 370, '#555') + text(X(0), 388, 'τ (MPa), positive down', 'middle') +
    `<circle cx="${X(r.avg)}" cy="${Y(0)}" r="${r.R * k}" fill="none" stroke="#0b6e75" stroke-width="2.5"/>` +
    line(X(sx), Y(txy), X(sy), Y(-txy), '#17242d') +
    line(X(r.avg), Y(0), X(r.sn), Y(r.tn), '#c2410c') +
    `<polyline points="${arc}" fill="none" stroke="#c2410c"/>` +
    dot(r.avg, 0, 'C', '#17242d') +
    dot(r.s1, 0, 'σ1', '#0b6e75') + dot(r.s2, 0, 'σ2', '#0b6e75') +
    dot(r.avg, r.R, 'τmax', '#0b6e75') +
    dot(sx, txy, 'X', '#17242d') + dot(sy, -txy, 'Y', '#17242d') +
    dot(r.sn, r.tn, 'N', '#c2410c') +
    text(10, 18, `N: σ = ${r.sn.toFixed(2)}, τ = ${r.tn.toFixed(2)} MPa. Angle X to N = 2θ = ${(2 * theta).toFixed(1)}° (CCW positive)`);
}

// The element turned by theta. Arrows show the true direction of each stress.
function drawElement(sx, sy, txy, theta) {
  const r = analyseStress(sx, sy, txy, theta);
  const syr = sx + sy - r.sn;          // normal stress on the y' face
  const t = toRad(theta);
  const n = [Math.cos(t), Math.sin(t)];    // x' direction
  const m = [-Math.sin(t), Math.cos(t)];   // y' direction
  const h = 60;                            // half the side of the square

  // point = a steps along u plus b steps along v (y is flipped for the screen)
  const P = (u, a, v = [0, 0], b = 0) => [200 + a * u[0] + b * v[0], 210 - (a * u[1] + b * v[1])];

  function arrow(p, q, colour) {
    const ang = Math.atan2(q[1] - p[1], q[0] - p[0]);
    const head = d => `${q[0] - 11 * Math.cos(ang + d)},${q[1] - 11 * Math.sin(ang + d)}`;
    return `<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="${colour}" stroke-width="2.5"/>` +
      `<polygon points="${q} ${head(0.45)} ${head(-0.45)}" fill="${colour}"/>`;
  }
  const text = (p, words) => `<text x="${p[0]}" y="${p[1]}" text-anchor="middle" font-size="13">${words}</text>`;

  const corners = [P(n, h, m, h), P(n, -h, m, h), P(n, -h, m, -h), P(n, h, m, -h)];
  let svg = `<polygon points="${corners.join(' ')}" fill="#dcebec" stroke="#17242d"/>`;

  // fixed x-y reference axes
  svg += '<path d="M200 210 H370 M200 210 V55" stroke="#888" stroke-dasharray="5 4" fill="none"/>' +
    text([380, 214], 'x') + text([200, 48], 'y');

  // [outward normal, the other axis, normal stress, sign of this face]
  [[n, m, r.sn, 1], [m, n, syr, 1], [n, m, r.sn, -1], [m, n, syr, -1]].forEach(([u, v, s, side]) => {
    if (Math.abs(s) >= 0.005) {            // tension points out, compression points in
      const a = P(u, side * (h + 18)), b = P(u, side * (h + 62));
      svg += s > 0 ? arrow(a, b, '#0b6e75') : arrow(b, a, '#0b6e75');
    }
    if (Math.abs(r.tn) >= 0.005) {
      const d = side * Math.sign(r.tn) * 38;
      svg += arrow(P(u, side * (h + 9), v, -d), P(u, side * (h + 9), v, d), '#c2410c');
    }
  });

  svg += text(P(n, h + 80), "x'") + text(P(m, h + 80), "y'") + text([200, 214], `θ = ${theta}°`);
  svg += text([200, 18], `σx' = ${r.sn.toFixed(2)}   σy' = ${syr.toFixed(2)}   τx'y' = ${r.tn.toFixed(2)} MPa`);
  svg += text([200, 405], 'Green: normal stress. Orange: shear stress. θ is CCW positive.');
  document.getElementById('element').innerHTML = svg;
}
