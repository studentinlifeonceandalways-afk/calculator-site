/* Weight Converter — CalcHub */
var WEIGHT_FACTORS = {
  mg: 0.000001, g: 0.001, kg: 1, t: 1000,
  oz: 0.028349523125, lb: 0.45359237, st: 6.35029318
};

function weightFmt(v) {
  if (v === 0) return '0';
  var a = Math.abs(v);
  if (a < 0.000001 || a >= 1e12) return v.toExponential(6);
  return String(round(v, 6));
}

window.calcWeight = function () {
  var value = num('weightValue');
  var fromEl = document.getElementById('fromUnit');
  var toEl = document.getElementById('toUnit');
  var from = fromEl ? fromEl.value : 'kg';
  var to = toEl ? toEl.value : 'lb';

  if (value < 0) throw new Error('Weight must be zero or greater.');
  if (!Object.prototype.hasOwnProperty.call(WEIGHT_FACTORS, from)) {
    throw new Error('Please choose a valid "from" unit.');
  }
  if (!Object.prototype.hasOwnProperty.call(WEIGHT_FACTORS, to)) {
    throw new Error('Please choose a valid "to" unit.');
  }

  var kg = value * WEIGHT_FACTORS[from];
  var result = kg / WEIGHT_FACTORS[to];

  return weightFmt(value) + ' ' + from + ' = ' + weightFmt(result) + ' ' + to;
};
