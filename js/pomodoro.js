window.calcPomodoro = function () {
  var w = num('work-minutes');
  var b = num('break-minutes');
  var c = num('cycles');

  if (w <= 0) throw new Error('Work minutes must be greater than 0');
  if (b < 0) throw new Error('Break minutes must be 0 or greater');
  if (c <= 0) throw new Error('Cycles must be greater than 0');
  if (c !== Math.floor(c)) throw new Error('Cycles must be a whole number');

  var totalFocus = w * c;
  var totalBreak = b * Math.max(0, c - 1);
  var totalElapsed = totalFocus + totalBreak;

  return 'Focus time: ' + totalFocus + ' min' +
    ' | Break time: ' + totalBreak + ' min' +
    ' | Total elapsed: ' + totalElapsed + ' min (' + round(totalElapsed / 60, 2) + ' h)';
};
