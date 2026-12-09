/* Fuel Economy Converter — CalcHub */
var FE_TO_KML = { 'mpg-us': 0.4251437075, 'mpg-uk': 0.35400619, 'km/l': 1 };

function feToKmL(v, unit) {
  if (unit === 'l/100km') {
    if (v <= 0) throw new Error('Litres per 100 km must be greater than 0.');
    return 100 / v;
  }
  if (!Object.prototype.hasOwnProperty.call(FE_TO_KML, unit)) {
    throw new Error('Unknown fuel economy unit.');
  }
  return v * FE_TO_KML[unit];
}

function feFromKmL(kml, unit) {
  if (unit === 'l/100km') {
    if (kml <= 0) throw new Error('Litres per 100 km must be greater than 0.');
    return 100 / kml;
  }
  if (!Object.prototype.hasOwnProperty.call(FE_TO_KML, unit)) {
    throw new Error('Unknown fuel economy unit.');
  }
  return kml / FE_TO_KML[unit];
}

window.calcFuelEconomy = function () {
  var value = num('economyValue');
  var fromEl = document.getElementById('fromUnit');
  var toEl = document.getElementById('toUnit');
  var from = fromEl ? fromEl.value : 'mpg-us';
  var to = toEl ? toEl.value : 'l/100km';

  if (value <= 0) throw new Error('Fuel economy must be greater than 0.');

  var kml = feToKmL(value, from);
  var result = feFromKmL(kml, to);

  return round(value, 4) + ' ' + from + ' = ' + round(result, 4) + ' ' + to +
    ' (equivalent to ' + round(kml, 4) + ' km/L)';
};
