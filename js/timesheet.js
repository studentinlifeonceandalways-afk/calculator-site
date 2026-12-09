window.calcTimesheet = function () {
  var totalMin = 0;
  var daysUsed = 0;

  for (var i = 1; i <= 5; i++) {
    var sEl = document.getElementById('day' + i + '-start');
    var eEl = document.getElementById('day' + i + '-end');
    var bEl = document.getElementById('day' + i + '-break');
    var s = sEl ? sEl.value : '';
    var e = eEl ? eEl.value : '';

    if (!s && !e) continue;
    if (!s || !e) throw new Error('Day ' + i + ': both start and end times are required');

    var sp = s.split(':');
    var ep = e.split(':');
    var inMin = parseInt(sp[0], 10) * 60 + parseInt(sp[1], 10);
    var outMin = parseInt(ep[0], 10) * 60 + parseInt(ep[1], 10);
    if (isNaN(inMin) || isNaN(outMin)) throw new Error('Day ' + i + ': times must be valid HH:MM');
    if (outMin < inMin) outMin += 24 * 60;

    var br = 0;
    if (bEl && bEl.value !== '') {
      br = parseFloat(bEl.value);
      if (isNaN(br) || br < 0) throw new Error('Day ' + i + ': break minutes must be 0 or greater');
    }

    var net = outMin - inMin - br;
    if (net < 0) throw new Error('Day ' + i + ': break exceeds shift length');

    totalMin += net;
    daysUsed++;
  }

  if (daysUsed === 0) throw new Error('Enter at least one day');

  var h = Math.floor(totalMin / 60);
  var m = Math.round(totalMin - h * 60);
  if (m === 60) { h++; m = 0; }

  return 'Total: ' + h + ' h ' + m + ' min | Decimal hours: ' + round(totalMin / 60, 2);
};
