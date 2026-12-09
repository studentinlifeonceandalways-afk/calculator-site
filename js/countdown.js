window.calcCountdown = function () {
  var dateEl = document.getElementById('target-date');
  if (!dateEl || !dateEl.value) throw new Error('Target date is required');
  var dp = dateEl.value.split('-');
  var y = parseInt(dp[0], 10), mo = parseInt(dp[1], 10) - 1, d = parseInt(dp[2], 10);
  var hh = 0, mm = 0;
  var timeEl = document.getElementById('target-time');
  if (timeEl && timeEl.value) {
    var tp = timeEl.value.split(':');
    hh = parseInt(tp[0], 10);
    mm = parseInt(tp[1], 10);
  }
  var target = new Date(y, mo, d, hh, mm, 0, 0);
  if (isNaN(target.getTime())) throw new Error('Target date or time is invalid');

  var now = new Date();
  var diffMs = target.getTime() - now.getTime();
  var past = diffMs < 0;
  var totalMinutes = Math.floor(Math.abs(diffMs) / 60000);
  var days = Math.floor(totalMinutes / (60 * 24));
  var remMin = totalMinutes - days * 60 * 24;
  var hours = Math.floor(remMin / 60);
  var minutes = remMin - hours * 60;
  var label = past ? 'Elapsed since target' : 'Remaining until target';
  return label + ': ' + days + ' days, ' + hours + ' hours, ' + minutes + ' minutes';
};
