window.calcOvulation = function () {
  var dateEl = document.getElementById('lastPeriod');
  var raw = dateEl ? dateEl.value : '';
  if (!raw) throw new Error('Please enter the first day of your last period');

  var start = new Date(raw + 'T00:00:00');
  if (isNaN(start.getTime())) throw new Error('Please enter a valid date');

  var cycleLength = num('cycleLength');
  if (cycleLength < 21 || cycleLength > 45) {
    throw new Error('Cycle length must be between 21 and 45 days');
  }

  var addDays = function (base, n) {
    var d = new Date(base.getTime());
    d.setDate(d.getDate() + n);
    return d;
  };

  var ovulation = addDays(start, Math.round(cycleLength) - 14);
  var fertileStart = addDays(ovulation, -5);
  var fertileEnd = addDays(ovulation, 1);
  var nextPeriod = addDays(start, Math.round(cycleLength));

  var months = ['January','February','March','April','May','June',
                'July','August','September','October','November','December'];
  var fmt = function (d) {
    return months[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear();
  };

  return 'Estimated ovulation: ' + fmt(ovulation) +
    ' | Fertile window: ' + fmt(fertileStart) + ' – ' + fmt(fertileEnd) +
    ' | Next period expected: ' + fmt(nextPeriod);
};
