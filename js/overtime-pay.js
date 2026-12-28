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
  return active ? active.dataset.tab : 'weekly';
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

window.calcOvertimePay = function () {
  var mode = getActiveMode();
  var rate = num('rate');
  var reg = num('regHours');
  var ot = num('otHours');
  var mult = num('multiplier');
  var weeks = num('weeks');

  if (rate <= 0) throw new Error('Hourly rate must be greater than 0');
  if (reg < 0) throw new Error('Regular hours cannot be negative');
  if (ot < 0) throw new Error('Overtime hours cannot be negative');
  if (mult < 1) throw new Error('Overtime multiplier must be at least 1');
  if (weeks <= 0) throw new Error('Weeks per year must be greater than 0');
  if (weeks > 52) throw new Error('Weeks per year cannot exceed 52');

  /* ---------- Weekly mode (original logic) ---------- */
  if (mode === 'weekly') {
    var regPay = rate * reg;
    var otPay = rate * mult * ot;
    var weekly = regPay + otPay;
    var premium = rate * (mult - 1) * ot;
    var annual = weekly * weeks;

    return 'Weekly gross: ' + money(weekly) +
           ' | Overtime premium: ' + money(premium) + '/week' +
           ' | Annual gross: ' + money(annual);
  }

  /* ---------- Daily mode (California-style) ---------- */
  if (mode === 'daily') {
    var threshold = numOrZero('dailyThresholdHours');
    if (threshold <= 0) threshold = 8;

    var totalHours = reg + ot;
    var dailyHours = totalHours / 5; // assume 5-day work week
    var dailyOt = Math.max(0, dailyHours - threshold);
    var weeklyOtFromDaily = dailyOt * 5;
    var weeklyOtFromWeek = Math.max(0, totalHours - 40);
    var weeklyOtHours = Math.max(weeklyOtFromDaily, weeklyOtFromWeek);
    var weeklyRegHours = totalHours - weeklyOtHours;

    var regPayD = rate * weeklyRegHours;
    var otPayD = rate * mult * weeklyOtHours;
    var weeklyD = regPayD + otPayD;
    var annualD = weeklyD * weeks;

    return 'Daily hours (5-day week): ' + round(dailyHours, 2) +
           ' | Daily OT threshold: ' + round(threshold, 2) + ' hrs' +
           ' | Weekly OT hours: ' + round(weeklyOtHours, 2) +
           ' | Regular weekly hours: ' + round(weeklyRegHours, 2) +
           ' | Weekly gross: ' + money(weeklyD) +
           ' | Annual gross: ' + money(annualD);
  }

  /* ---------- Double Time mode ---------- */
  if (mode === 'double-time') {
    var dtHours = numOrZero('doubleTimeHours');
    var dtMult = numOrZero('doubleTimeMultiplier');
    if (dtMult <= 0) dtMult = 2.0;
    if (dtMult < 1) throw new Error('Double-time multiplier must be at least 1');

    var regPayDT = rate * reg;
    var otPayDT = rate * mult * ot;
    var dtPay = rate * dtMult * dtHours;
    var weeklyDT = regPayDT + otPayDT + dtPay;
    var annualDT = weeklyDT * weeks;

    return 'Regular pay: ' + money(regPayDT) +
           ' | Overtime pay: ' + money(otPayDT) +
           ' | Double-time pay: ' + money(dtPay) +
           ' | Weekly gross: ' + money(weeklyDT) +
           ' | Annual gross: ' + money(annualDT);
  }

  throw new Error('Unknown mode');
};