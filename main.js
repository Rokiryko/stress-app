// Connects the page to the maths and the drawing.
const ids = ['sx', 'sy', 'txy', 'theta'];
const el = id => document.getElementById(id);

function update() {
  const values = ids.map(id => el(id).valueAsNumber);
  const table = el('results');
  if (values.some(Number.isNaN)) {
    table.innerHTML = '<tr><td>Fill in all four inputs with numbers.</td></tr>';
    el('mohr').innerHTML = '';
    el('element').innerHTML = '';
    return;
  }
  const r = analyseStress(...values);
  const noDirection = r.R < 1e-9;
  const mpa = v => v.toFixed(2) + ' MPa';
  const deg = v => noDirection ? 'any direction' : v.toFixed(2) + '°';

  const rows = [
    ['Average stress', mpa(r.avg)],
    ['Principal stress σ1', mpa(r.s1)],
    ['Direction θp1', deg(r.thetaP1)],
    ['Principal stress σ2', mpa(r.s2)],
    ['Direction θp2', deg(r.thetaP2)],
    ['Max in-plane shear', mpa(r.tauMax)],
    ['Max shear plane θs', deg(r.thetaS)],
    ['Normal stress on θ plane', mpa(r.sn)],
    ['Shear stress on θ plane', mpa(r.tn)]
  ];
  table.innerHTML = rows.map(([name, v]) => `<tr><td>${name}</td><td>${v}</td></tr>`).join('');
  drawMohr(...values);
  drawElement(...values);
}

// moving the slider fills the angle box; typing in the box moves the slider
el('slider').addEventListener('input', () => { el('theta').value = el('slider').value; update(); });
el('theta').addEventListener('input', () => { el('slider').value = el('theta').value; });
ids.forEach(id => el(id).addEventListener('input', update));
update();

// ---- Strain rosette section ----
const rosetteIds = ['ea', 'eb', 'ec', 'E', 'nu'];

function updateRosette() {
  const v = rosetteIds.map(id => el(id).valueAsNumber);
  const table = el('rosetteResults');
  const [, , , E, nu] = v;
  if (v.some(Number.isNaN) || E <= 0 || nu <= -1 || nu > 0.5) {
    table.innerHTML = '<tr><td>Enter all values. E must be above 0 and ν between -1 and 0.5.</td></tr>';
    return;
  }
  const r = analyseRosette(el('type').value, ...v);
  const ue = x => x.toFixed(2) + ' µε';
  const mpa = x => x.toFixed(2) + ' MPa';
  const rows = [
    ['Normal strain εx', ue(r.ex)],
    ['Normal strain εy', ue(r.ey)],
    ['Shear strain γxy', ue(r.gxy)],
    ['Principal strain ε1', ue(r.e1)],
    ['Principal strain ε2', ue(r.e2)],
    ['Direction of ε1 and σ1 (from x, CCW)', r.R < 1e-9 ? 'any direction' : r.theta1.toFixed(2) + '°'],
    ['Principal stress σ1', mpa(r.s1)],
    ['Principal stress σ2', mpa(r.s2)]
  ];
  table.innerHTML = rows.map(([name, x]) => `<tr><td>${name}</td><td>${x}</td></tr>`).join('');
}

[...rosetteIds, 'type'].forEach(id => el(id).addEventListener('input', updateRosette));
updateRosette();
