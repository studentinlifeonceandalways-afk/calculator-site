window.calcCoffeeRatio = function () {
  function parseRatio(s) {
    if (s === null || s === undefined) return null;
    var t = String(s).trim();
    if (!t) return null;
    if (t.indexOf(':') !== -1) {
      var parts = t.split(':');
      if (parts.length !== 2) {
        throw new Error('Ratio must be "1:N" or a single decimal');
      }
      var a = parseFloat(parts[0]);
      var b = parseFloat(parts[1]);
      if (isNaN(a) || isNaN(b) || a <= 0 || b <= 0) {
        throw new Error('Ratio parts must be positive numbers');
      }
      return b / a;
    }
    var v = parseFloat(t);
    if (isNaN(v) || v <= 0) {
      throw new Error('Ratio must be a positive number');
    }
    return v < 1 ? 1 / v : v;
  }

  var modeEl = document.getElementById('ratioMode');
  var mode = modeEl ? modeEl.value : 'solve-ratio';

  var doseEl = document.getElementById('coffeeDose');
  var waterEl = document.getElementById('waterAmount');
  var ratioEl = document.getElementById('ratioInput');

  var dose = (doseEl && doseEl.value !== '') ? parseFloat(doseEl.value) : null;
  var water = (waterEl && waterEl.value !== '') ? parseFloat(waterEl.value) : null;
  var ratio = parseRatio(ratioEl ? ratioEl.value : null);

  if (dose !== null && (isNaN(dose) || dose <= 0)) throw new Error('Coffee dose must be greater than 0');
  if (water !== null && (isNaN(water) || water <= 0)) throw new Error('Water amount must be greater than 0');

  if (mode === 'solve-ratio') {
    if (dose === null) throw new Error('Enter coffee dose');
    if (water === null) throw new Error('Enter water amount');
    var r = water / dose;
    return 'Ratio: 1:' + round(r, 1) +
      ' | Dose: ' + round(dose, 1) + ' g' +
      ' | Water: ' + round(water, 1) + ' g';
  }

  if (mode === 'solve-water') {
    if (dose === null) throw new Error('Enter coffee dose');
    if (ratio === null) throw new Error('Enter ratio (e.g. 1:16)');
    var w = dose * ratio;
    return 'Water needed: ' + round(w, 1) + ' g' +
      ' | Ratio: 1:' + round(ratio, 1) +
      ' | Dose: ' + round(dose, 1) + ' g';
  }

  if (mode === 'solve-dose') {
    if (water === null) throw new Error('Enter water amount');
    if (ratio === null) throw new Error('Enter ratio (e.g. 1:16)');
    var d = water / ratio;
    return 'Coffee dose needed: ' + round(d, 1) + ' g' +
      ' | Ratio: 1:' + round(ratio, 1) +
      ' | Water: ' + round(water, 1) + ' g';
  }

  throw new Error('Invalid mode');
};
