/* Road Trip Cost Calculator — CalcHub */
function rtOptional(id) {
  var el = document.getElementById(id);
  if (!el) return 0;
  var v = parseFloat(el.value);
  return isNaN(v) ? 0 : v;
}

function rtToKmPerL(value, unit) {
  if (unit === 'l/100km') {
    if (value <= 0) throw new Error('Litres per 100 km must be greater than 0.');
    return 100 / value;
  }
  if (unit === 'mpg-us') return value * 0.4251437075;
  if (unit === 'mpg-uk') return value * 0.35400619;
  if (unit === 'km/l') return value;
  throw new Error('Unknown fuel economy unit.');
}

window.calcRoadTripCost = function () {
  var distance = num('rtDistance');
  var economy = num('rtEconomy');
  var fuelPrice = num('rtFuelPrice');

  var distEl = document.getElementById('rtDistUnit');
  var ecoEl = document.getElementById('rtEcoUnit');
  var priceEl = document.getElementById('rtPriceUnit');

  var distUnit = distEl ? distEl.value : 'mi';
  var ecoUnit = ecoEl ? ecoEl.value : 'mpg-us';
  var priceUnit = priceEl ? priceEl.value : 'gal';

  if (distance <= 0) throw new Error('Total distance must be greater than 0.');
  if (economy <= 0) throw new Error('Fuel economy must be greater than 0.');
  if (fuelPrice < 0) throw new Error('Fuel price must be zero or greater.');

  var tolls = rtOptional('rtTolls');
  var lodging = rtOptional('rtLodging');
  var food = rtOptional('rtFood');

  if (tolls < 0 || lodging < 0 || food < 0) {
    throw new Error('Optional costs cannot be negative.');
  }

  var distanceKm = distUnit === 'km' ? distance : distance * 1.609344;
  var distanceMi = distUnit === 'mi' ? distance : distance / 1.609344;

  var kmPerL = rtToKmPerL(economy, ecoUnit);
  var litres = distanceKm / kmPerL;
  var gallons = litres / 3.785411784;

  var fuelCost;
  if (priceUnit === 'l') {
    fuelCost = litres * fuelPrice;
  } else if (priceUnit === 'gal') {
    fuelCost = gallons * fuelPrice;
  } else {
    throw new Error('Unknown fuel price unit.');
  }

  var nonFuel = tolls + lodging + food;
  var total = fuelCost + nonFuel;
  var perMile = total / distanceMi;
  var perKm = total / distanceKm;

  return 'Fuel used: ' + round(gallons, 2) + ' US gal (' + round(litres, 2) + ' L)' +
    ' | Fuel cost: ' + money(fuelCost) +
    ' | Non-fuel costs: ' + money(nonFuel) +
    ' | Total trip cost: ' + money(total) +
    ' | Per mile: ' + money(perMile) +
    ' | Per km: ' + money(perKm);
};
