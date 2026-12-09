window.calcOvertime = function () {
  var w = num('weekly-hours');
  var tEl = document.getElementById('threshold');
  var mEl = document.getElementById('multiplier');

  var threshold = (tEl && tEl.value !== '') ? parseFloat(tEl.value) : 40;
  var multiplier = (mEl && mEl.value !== '') ? parseFloat(mEl.value) : 1.5;

  if (isNaN(threshold) || threshold <= 0) throw new Error('Threshold must be greater than 0');
  if (isNaN(multiplier) || multiplier < 1) throw new Error('Multiplier must be 1 or greater');
  if (w < 0) throw new Error('Weekly hours must be 0 or greater');

  var regular = Math.min(w, threshold);
  var overtime = Math.max(0, w - threshold);
  var weighted = regular + overtime * multiplier;

  return 'Regular hours: ' + round(regular, 2) +
    ' | Overtime hours: ' + round(overtime, 2) +
    ' | Total hours: ' + round(w, 2) +
    ' | Overtime-weighted hours: ' + round(weighted, 2);
};
