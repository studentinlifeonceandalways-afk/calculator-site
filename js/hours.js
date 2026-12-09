window.calcHours = function () {
  var inEl = document.getElementById('clock-in');
  var outEl = document.getElementById('clock-out');
  if (!inEl || !inEl.value) throw new Error('Clock-in time is required');
  if (!outEl || !outEl.value) throw new Error('Clock-out time is required');

  var ip = inEl.value.split(':');
  var op = outEl.value.split(':');
  var inMin = parseInt(ip[0], 10) * 60 + parseInt(ip[1], 10);
  var outMin = parseInt(op[0], 10) * 60 + parseInt(op[1], 10);
  if (isNaN(inMin) || isNaN(outMin)) throw new Error('Times must be valid HH:MM');
  if (outMin < inMin) outMin += 24 * 60;

  var grossMin = outMin - inMin;
  var breakMin = 0;
  var bEl = document.getElementById('break-minutes');
  if (bEl && bEl.value !== '') {
    breakMin = parseFloat(bEl.value);
    if (isNaN(breakMin) || breakMin < 0) throw new Error('Break minutes must be 0 or greater');
  }

  var netMin = grossMin - breakMin;
  if (netMin < 0) throw new Error('Break exceeds total shift length');

  var h = Math.floor(netMin / 60);
  var m = Math.round(netMin - h * 60);
  if (m === 60) { h++; m = 0; }

  return 'Hours: ' + h + ' h ' + m + ' min | Decimal hours: ' + round(netMin / 60, 2);
};
