window.calcSleep = function () {
  var modeEl = document.getElementById('mode');
  var mode = modeEl ? modeEl.value : 'wake';

  var timeEl = document.getElementById('sleepTime');
  var raw = timeEl ? timeEl.value : '';
  if (!raw) throw new Error('Please enter a time');

  var parts = raw.split(':');
  if (parts.length < 2) throw new Error('Please enter a valid time');

  var h = parseInt(parts[0], 10);
  var m = parseInt(parts[1], 10);
  if (isNaN(h) || isNaN(m)) throw new Error('Please enter a valid time');

  var base = new Date();
  base.setHours(h, m, 0, 0);

  var pad = function (n) { return (n < 10 ? '0' : '') + n; };

  var fmt = function (d) {
    return pad(d.getHours()) + ':' + pad(d.getMinutes());
  };

  var shift = function (date, minutes) {
    var d = new Date(date.getTime());
    d.setMinutes(d.getMinutes() + minutes);
    return d;
  };

  var out = [];

  if (mode === 'wake') {
    var cycles = [6, 5, 4];
    for (var i = 0; i < cycles.length; i++) {
      var c = cycles[i];
      var mins = c * 90 + 15;
      var bed = shift(base, -mins);
      out.push(c + ' cycles (' + round(c * 1.5, 1) + ' h sleep): ' + fmt(bed));
    }
    return 'Bedtimes for a ' + fmt(base) + ' wake-up — ' + out.join(' | ');
  }

  var cycles2 = [4, 5, 6];
  for (var j = 0; j < cycles2.length; j++) {
    var c2 = cycles2[j];
    var mins2 = c2 * 90 + 15;
    var wake = shift(base, mins2);
    out.push(c2 + ' cycles (' + round(c2 * 1.5, 1) + ' h sleep): ' + fmt(wake));
  }
  return 'Wake times after a ' + fmt(base) + ' bedtime — ' + out.join(' | ');
};
