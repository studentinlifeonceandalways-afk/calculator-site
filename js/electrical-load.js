window.calcElectricalLoad = function () {
  var floorArea = num('floorArea');
  var vaPerSqFt = num('vaPerSqFt');
  var smallCircuits = num('smallCircuits');
  var laundryEl = document.getElementById('laundry');
  var laundry = laundryEl && laundryEl.value === '1' ? 1500 : 0;
  var applianceVA = num('applianceVA');
  var largestMotor = num('largestMotor');
  var voltageEl = document.getElementById('voltage');
  var voltage = voltageEl && voltageEl.value !== '' ? parseFloat(voltageEl.value) : 240;

  if (floorArea <= 0) throw new Error('Floor area must be greater than 0');
  if (vaPerSqFt <= 0) throw new Error('VA per square foot must be greater than 0');
  if (smallCircuits < 0) throw new Error('Small appliance circuits cannot be negative');
  if (applianceVA < 0) throw new Error('Appliance VA cannot be negative');
  if (largestMotor < 0) throw new Error('Largest motor VA cannot be negative');
  if (voltage <= 0) throw new Error('Voltage must be greater than 0');

  var lighting = floorArea * vaPerSqFt;
  var smallApp = smallCircuits * 1500;
  var connected = lighting + smallApp + laundry + applianceVA;
  var demandBeforeMotor = connected <= 10000 ? connected : 10000 + (connected - 10000) * 0.40;
  var demand = demandBeforeMotor + largestMotor * 0.25;
  var amps = demand / voltage;

  return 'Connected load: ' + round(connected, 0) + ' VA' +
    ' | Demand load: ' + round(demand, 0) + ' VA' +
    ' | Service amps at ' + voltage + ' V: ' + round(amps, 2) + ' A';
};
