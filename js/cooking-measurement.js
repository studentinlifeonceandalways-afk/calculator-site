/* Cooking Measurement Converter — CalcHub */
var COOK_VOLUME_ML = {
  tsp: 5, tbsp: 15, 'fl-oz': 30, cup: 240, ml: 1, l: 1000
};
var COOK_WEIGHT_G = {
  oz: 28.349523125, lb: 453.59237, g: 1, kg: 1000
};

function cookFmt(v) {
  if (v === 0) return '0';
  var a = Math.abs(v);
  if (a < 0.000001 || a >= 1e12) return v.toExponential(6);
  return String(round(v, 4));
}

window.calcCookingMeasurement = function () {
  var value = num('cookValue');
  var fromEl = document.getElementById('fromUnit');
  var toEl = document.getElementById('toUnit');
  var from = fromEl ? fromEl.value : 'cup';
  var to = toEl ? toEl.value : 'ml';

  if (value < 0) throw new Error('The value to convert must be zero or greater.');

  var fromVol = Object.prototype.hasOwnProperty.call(COOK_VOLUME_ML, from);
  var toVol = Object.prototype.hasOwnProperty.call(COOK_VOLUME_ML, to);
  var fromWt = Object.prototype.hasOwnProperty.call(COOK_WEIGHT_G, from);
  var toWt = Object.prototype.hasOwnProperty.call(COOK_WEIGHT_G, to);

  if (!fromVol && !fromWt) throw new Error('Please choose a valid "from" unit.');
  if (!toVol && !toWt) throw new Error('Please choose a valid "to" unit.');

  var result;
  var note = '';

  if (fromVol && toVol) {
    result = (value * COOK_VOLUME_ML[from]) / COOK_VOLUME_ML[to];
    note = ' (volume to volume)';
  } else if (fromWt && toWt) {
    result = (value * COOK_WEIGHT_G[from]) / COOK_WEIGHT_G[to];
    note = ' (weight to weight)';
  } else {
    var density = num('density');
    if (density <= 0) {
      throw new Error('Density must be greater than 0 for volume to weight conversions.');
    }
    if (fromVol && toWt) {
      var ml = value * COOK_VOLUME_ML[from];
      var grams = ml * density;
      result = grams / COOK_WEIGHT_G[to];
    } else {
      var gramsIn = value * COOK_WEIGHT_G[from];
      var mlOut = gramsIn / density;
      result = mlOut / COOK_VOLUME_ML[to];
    }
    note = ' using density ' + density + ' g/ml (approximate)';
  }

  return cookFmt(value) + ' ' + from + ' = ' + cookFmt(result) + ' ' + to + note;
};
