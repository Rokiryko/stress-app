// Pure maths only: no page code here.
// Signs: tension positive, angles counterclockwise positive.
const toRad = deg => deg * Math.PI / 180;
const toDeg = rad => rad * 180 / Math.PI;

function analyseStress(sx, sy, txy, thetaDeg) {
  const avg = (sx + sy) / 2;               // centre of Mohr's circle
  const half = (sx - sy) / 2;
  const R = Math.hypot(half, txy);         // radius of Mohr's circle

  // atan2 picks the correct quadrant, so this angle always gives sigma1
  const thetaP1 = toDeg(0.5 * Math.atan2(txy, half));

  const t = toRad(2 * thetaDeg);
  return {
    avg, R,
    s1: avg + R,
    s2: avg - R,
    thetaP1,
    thetaP2: thetaP1 > 0 ? thetaP1 - 90 : thetaP1 + 90,
    tauMax: R,                             // maximum IN-PLANE shear
    thetaS: thetaP1 - 45,                  // plane where shear = +R
    sn: avg + half * Math.cos(t) + txy * Math.sin(t),   // normal stress on theta plane
    tn: -half * Math.sin(t) + txy * Math.cos(t)         // shear stress on theta plane
  };
}
