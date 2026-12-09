window.calcTimeZoneConverter = function () {
  function parseOffset(raw, name) {
    if (raw === null || raw === undefined) throw new Error(name + ' is required');
    var s = String(raw).trim().toUpperCase();
    if (!s) throw new Error(name + ' is required');
    if (s.indexOf('UTC') === 0) s = s.substring(3).trim();
    if (s === '' || s === 'Z') return 0;
    var sign = 1;
    if (s.charAt(0) === '+') { s = s.substring(1); }
    else if (s.charAt(0) === '-') { sign = -1; s = s.substring(1); }
    var parts = s.split(':');
    var h, m = 0;
    if (parts.length === 1) {
      h = parseFloat(parts[0]);
    } else if (parts.length === 2) {
      h = parseFloat(parts[0]);
      m = parseFloat(parts[1]);
    } else {
      throw new Error(name + ' must be like +05:30, -8, or 0');
    }
    if (isNaN(h) || isNaN(m)) throw new Error(name + ' must be numeric');
    if (m < 0 || m >= 60) throw new Error(name + ' minutes must be 0–59');
    return sign * (h * 60 + m);
  }

  function pad2(n) { return n < 10 ? '0' + n : '' + n; }

  var srcEl = document.getElementById('source-offset');
  var tgtEl = document.getElementById('target-offset');
  var timeEl = document.getElementById('time');
  var dateEl = document.getElementById('date');

  if (!srcEl || !srcEl.value.trim()) throw new Error('Source offset is required');
  if (!tgtEl || !tgtEl.value.trim()) throw new Error('Target offset is required');
  if (!timeEl || !timeEl.value) throw new Error('Time is required');

  var srcOff = parseOffset(srcEl.value, 'Source offset');
  var tgtOff = parseOffset(tgtEl.value, 'Target offset');

  var tp = timeEl.value.split(':');
  var hh = parseInt(tp[0], 10);
  var mm = parseInt(tp[1], 10);
  if (isNaN(hh) || isNaN(mm) || hh < 0 || hh > 23 || mm < 0 || mm > 59) {
    throw new Error('Time must be a valid HH:MM');
  }

  var datePart = null;
  if (dateEl && dateEl.value) {
    var dp = dateEl.value.split('-');
    var y = parseInt(dp[0], 10), mo = parseInt(dp[1], 10) - 1, d = parseInt(dp[2], 10);
    datePart = new Date(y, mo, d);
    if (isNaN(datePart.getTime())) throw new Error('Date is invalid');
  }

  var srcLocalMin = hh * 60 + mm;
  var utcMin = srcLocalMin - srcOff;
  var tgtLocalMin = utcMin + tgtOff;

  var dayShift = 0;
  while (tgtLocalMin < 0) { tgtLocalMin += 1440; dayShift--; }
  while (tgtLocalMin >= 1440) { tgtLocalMin -= 1440; dayShift++; }

  var th = Math.floor(tgtLocalMin / 60);
  var tm = tgtLocalMin - th * 60;

  if (datePart) {
    var shifted = new Date(datePart.getTime());
    shifted.setDate(shifted.getDate() + dayShift);
    return 'Converted: ' + shifted.getFullYear() + '-' + pad2(shifted.getMonth() + 1) + '-' +
      pad2(shifted.getDate()) + ' ' + pad2(th) + ':' + pad2(tm);
  }

  var out = 'Converted time: ' + pad2(th) + ':' + pad2(tm);
  if (dayShift === 1) out += ' (next day)';
  else if (dayShift === -1) out += ' (previous day)';
  else if (dayShift > 1) out += ' (+' + dayShift + ' days)';
  else if (dayShift < -1) out += ' (' + dayShift + ' days)';
  return out;
};
