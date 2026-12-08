window.calcPace = function () {
  var distance = num('distance');
  var hoursEl = document.getElementById('hours');
  var minEl = document.getElementById('minutes');
  var secEl = document.getElementById('seconds');

  var hours = hoursEl && hoursEl.value !== '' ? parseFloat(hoursEl.value) : 0;
  var minutes = minEl && minEl.value !== '' ? parseFloat(minEl.value) : 0;
  var seconds = secEl && secEl.value !== '' ? parseFloat(secEl.value) : 0;

  if (isNaN(hours)) hours = 0;
  if (isNaN(minutes)) minutes = 0;
  if (isNaN(seconds)) seconds = 0;

  if (distance <= 0) throw new Error('Distance must be greater than 0 km');
  if (hours < 0 || minutes < 0 || seconds < 0) throw new Error('Time components cannot be negative');
  if (minutes > 59) throw new Error('Minutes must be 59 or less');
  if (seconds > 59) throw new Error('Seconds must be 59 or less');

  var totalMin = hours * 60 + minutes + seconds / 60;
  if (totalMin <= 0) throw new Error('Total time must be greater than zero');

  var paceMinPerKm = totalMin / distance;
  var paceMinPerMile = paceMinPerKm * 1.60934;
  var speedKmh = distance / (totalMin / 60);
  var speedMph = speedKmh / 1.60934;

  var fmtPace = function (m) {
    var mm = Math.floor(m);
    var ss = Math.round((m - mm) * 60);
    if (ss === 60) { mm += 1; ss = 0; }
    return mm + ':' + (ss < 10 ? '0' + ss : ss);
  };

  return 'Pace: ' + fmtPace(paceMinPerKm) + ' /km (' + fmtPace(paceMinPerMile) + ' /mile)' +
    ' | Speed: ' + round(speedKmh, 2) + ' km/h (' + round(speedMph, 2) + ' mph)' +
    ' | Total distance: ' + round(distance, 2) + ' km in ' + round(totalMin, 1) + ' min';
};
