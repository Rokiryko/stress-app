// Rosette maths only. Strains in microstrain, E in GPa, stresses in MPa.
function analyseRosette(type, ea, eb, ec, E, nu) {
  const ex = ea;
  let ey, gxy;
  if (type === 'rectangular') {            // gauges at 0, 45, 90 degrees
    ey = ec;
    gxy = 2 * eb - ea - ec;
  } else {                                 // delta: gauges at 0, 60, 120 degrees
    ey = (2 * eb + 2 * ec - ea) / 3;
    gxy = 2 * (eb - ec) / Math.sqrt(3);    // engineering shear strain
  }

  const avg = (ex + ey) / 2;
  const R = Math.hypot((ex - ey) / 2, gxy / 2);   // note gamma/2
  const e1 = avg + R, e2 = avg - R;
  const theta1 = 0.5 * Math.atan2(gxy, ex - ey) * 180 / Math.PI;

  // plane stress Hooke's law (GPa x 1000 = MPa, microstrain x 1e-6 = strain)
  const k = (E * 1000) / (1 - nu * nu) * 1e-6;
  return { ex, ey, gxy, e1, e2, theta1, R,
           s1: k * (e1 + nu * e2), s2: k * (e2 + nu * e1) };
}
