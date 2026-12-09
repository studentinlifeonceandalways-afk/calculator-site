/* Fuel Cost Calculator — CalcHub */
var FC_MPG_US = 0.4251437075;
var FC_MPG_UK = 0.35400619;

function fcToKmPerL(value, unit) {
  if (unit === 'l/100km') {
    if (value <= 0) throw new Error('Litres per 100 km must be greater than 0.');
    return 100 / value;
  }
  if (unit === 'mpg-us') return value * FC_MPG_US;
  if (unit === 'mpg-uk') return value * FC_MPG_UK;
  if (unit === 'km/l') return value;
  throw new Error('Unknown fuel economy unit.');
}

window.calcFuelCost = function () {
  var distance = num('distance');
  var economy = num('economy');
  var fuelPrice = num('fuelPrice');

  var distEl = document.getElementById('distUnit');
  var ecoEl = document.getElementById('ecoUnit');
  var priceEl = document.getElementById('priceUnit');

  var distUnit = distEl ? distEl.value : 'mi';
  var ecoUnit = ecoEl ? ecoEl.value : 'mpg-us';
  var priceUnit = priceEl ? priceEl.value : 'gal';

  if (distance <= 0) throw new Error('Trip distance must be greater than 0.');
  if (economy <= 0) throw new Error('Fuel economy must be greater than 0.');
  if (fuelPrice < 0) throw new Error('Fuel price must be zero or greater.');

  var distanceKm = distUnit === 'km' ? distance : distance * 1.609344;
  var distanceMi = distUnit === 'mi' ? distance : distance / 1.609344;

  var kmPerL = fcToKmPerL(economy, ecoUnit);
  var litres = distanceKm / kmPerL;
  var gallons = litres / 3.785411784;

  var cost;
  if (priceUnit === 'l') {
    cost = litres * fuelPrice;
  } else if (priceUnit === 'gal') {
    cost = gallons * fuelPrice;
  } else {
    throw new Error('Unknown fuel price unit.');
  }

  var perMile = cost / distanceMi;
  var perKm = cost / distanceKm;

  return 'Fuel used: ' + round(litres, 2) + ' L (' + round(gallons, 2) + ' US gal)' +
    ' | Total fuel cost: ' + money(cost) +
    ' | Cost per mile: ' + money(perMile) +
    ' | Cost per km: ' + money(perKm);
};
