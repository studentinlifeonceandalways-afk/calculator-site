/* EV Charging Cost Calculator — CalcHub */
window.calcEvChargingCost = function () {
  var battery = num('batteryKwh');
  var startSoc = num('startSoc');
  var targetSoc = num('targetSoc');
  var rate = num('ratePerKwh');

  var effEl = document.getElementById('efficiency');
  var effRaw = effEl ? parseFloat(effEl.value) : NaN;
  var efficiency = isNaN(effRaw) ? 100 : effRaw;

  if (battery <= 0) throw new Error('Battery capacity must be greater than 0.');
  if (startSoc < 0 || startSoc > 100) throw new Error('Starting state of charge must be between 0 and 100.');
  if (targetSoc < 0 || targetSoc > 100) throw new Error('Target state of charge must be between 0 and 100.');
  if (targetSoc <= startSoc) throw new Error('Target state of charge must be higher than the starting state.');
  if (rate < 0) throw new Error('Electricity rate must be zero or greater.');
  if (efficiency <= 0 || efficiency > 100) throw new Error('Charging efficiency must be between 1 and 100.');

  var energyAdded = battery * (targetSoc - startSoc) / 100;
  var gridEnergy = energyAdded / (efficiency / 100);
  var cost = gridEnergy * rate;
  var costPerKwhAdded = cost / energyAdded;

  return 'Energy added: ' + round(energyAdded, 2) + ' kWh' +
    ' | Grid energy drawn: ' + round(gridEnergy, 2) + ' kWh' +
    ' | Charging cost: ' + money(cost) +
    ' | Cost per kWh added: ' + money(costPerKwhAdded);
};
