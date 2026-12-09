/* Length Converter — CalcHub */
var LENGTH_FACTORS = {
  mm: 0.001, cm: 0.01, m: 1, km: 1000,
  in: 0.0254, ft: 0.3048, yd: 0.9144, mi: 1609.344
};

function lengthFmt(v) {
  if (v === 0) return '0';
  var a = Math.abs(v);
  if (a < 0.000001 || a >= 1e12) return v.toExponential(6);
  return String(round(v, 6));
}

window.calcLength = function () {
  var value = num('lengthValue');
  var fromEl = document.getElementById('fromUnit');
  var toEl = document.getElementById('toUnit');
  var from = fromEl ? fromEl.value : 'm';
  var to = toEl ? toEl.value : 'ft';

  if (value < 0) throw new Error('Length must be zero or greater.');
  if (!Object.prototype.hasOwnProperty.call(LENGTH_FACTORS, from)) {
    throw new Error('Please choose a valid "from" unit.');
  }
  if (!Object.prototype.hasOwnProperty.call(LENGTH_FACTORS, to)) {
    throw new Error('Please choose a valid "to" unit.');
  }

  var metres = value * LENGTH_FACTORS[from];
  var result = metres / LENGTH_FACTORS[to];

  return lengthFmt(value) + ' ' + from + ' = ' + lengthFmt(result) + ' ' + to;
};
