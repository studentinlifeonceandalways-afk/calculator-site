(function () {
  var tabs = document.querySelectorAll('.mode-tab');
  if (tabs.length === 0) return;
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var mode = this.dataset.tab;
      document.querySelectorAll('.mode-tab').forEach(function (t) {
        t.classList.toggle('active', t.dataset.tab === mode);
      });
      document.querySelectorAll('[data-mode]').forEach(function (el) {
        var modes = el.dataset.mode.split(/\s+/);
        el.style.display = (modes.indexOf('all') !== -1 || modes.indexOf(mode) !== -1) ? '' : 'none';
      });
    });
  });
  tabs[0].click();
})();

function getActiveMode() {
  var active = document.querySelector('.mode-tab.active');
  return active ? active.dataset.tab : 'standard';
}

function numOrZero(id) {
  var el = document.getElementById(id);
  if (!el) return 0;
  var val = (el.value || '').trim();
  if (val === '') return 0;
  var parsed = parseFloat(val);
  if (isNaN(parsed) || parsed < 0) return 0;
  return parsed;
}

window.calcHourlyToSalary = function () {
  var mode = getActiveMode();
  var hourly = num('hourly');
  var hours = num('hours');
  var weeks = num('weeks');

  if (hourly <= 0) throw new Error('Hourly rate must be greater than 0');
  if (hours <= 0) throw new Error('Hours per week must be greater than 0');
  if (weeks <= 0) throw new Error('Weeks per year must be greater than 0');
  if (weeks > 52) throw new Error('Weeks per year cannot exceed 52');

  var regularWeekly = hourly * hours;
  var weekly = regularWeekly;
  var effectiveWeeks = weeks;

  /* ---------- With Overtime mode ---------- */
  if (mode === 'overtime') {
    var otHours = numOrZero('overtimeHoursPerWeek');
    var otMult = numOrZero('overtimeMultiplier');
    if (otMult <= 0) otMult = 1.5;
    if (otHours > 0 && otMult < 1) throw new Error('Overtime multiplier must be at least 1');

    var overtimeWeekly = hourly * otMult * otHours;
    weekly = regularWeekly + overtimeWeekly;

    var annualOt = weekly * effectiveWeeks;
    var monthlyOt = annualOt / 12;
    var dailyOt = weekly / 5;

    return 'Overtime hours/week: ' + otHours + ' at ' + round(otMult, 2) + 'x' +
           ' | Regular weekly: ' + money(regularWeekly) +
           ' | Overtime weekly: ' + money(overtimeWeekly) +
           ' | Total weekly: ' + money(weekly) +
           ' | Annual: ' + money(annualOt) +
           ' | Monthly: ' + money(monthlyOt) +
           ' | Daily: ' + money(dailyOt);
  }

  /* ---------- With Unpaid Time Off mode ---------- */
  if (mode === 'pto') {
    var unpaid = numOrZero('unpaidWeeksPerYear');
    if (unpaid >= weeks) throw new Error('Unpaid weeks must be fewer than total weeks per year');

    effectiveWeeks = weeks - unpaid;

    var annualPto = weekly * effectiveWeeks;
    var monthlyPto = annualPto / 12;
    var dailyPto = weekly / 5;

    return 'Paid weeks per year: ' + round(effectiveWeeks, 2) +
           ' | Unpaid weeks: ' + round(unpaid, 2) +
           ' | Weekly: ' + money(weekly) +
           ' | Annual: ' + money(annualPto) +
           ' | Monthly: ' + money(monthlyPto) +
           ' | Daily: ' + money(dailyPto);
  }

  /* ---------- Standard mode (original logic) ---------- */
  var annual = weekly * effectiveWeeks;
  var monthly = annual / 12;
  var daily = weekly / 5;

  return 'Annual: ' + money(annual) +
         ' | Monthly: ' + money(monthly) +
         ' | Weekly: ' + money(weekly) +
         ' | Daily: ' + money(daily);
};