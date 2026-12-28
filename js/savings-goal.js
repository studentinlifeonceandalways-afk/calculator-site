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
  return active ? active.dataset.tab : 'monthly';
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

window.calcSavingsGoal = function () {
  var mode = getActiveMode();
  var current = num('current');
  var annual = num('annualReturn');

  if (current < 0) throw new Error('Current savings cannot be negative');
  if (annual < 0) throw new Error('Annual return cannot be negative');

  var r = annual / 100 / 12;

  /* ---------- Find Monthly Deposit mode (original logic) ---------- */
  if (mode === 'monthly') {
    var goal = num('goal');
    var months = num('months');

    if (goal <= 0) throw new Error('Savings goal must be greater than 0');
    if (months <= 0) throw new Error('Months must be greater than 0');

    var growthCurrent = current * Math.pow(1 + r, months);

    if (growthCurrent >= goal) {
      return 'Current savings alone reach the goal | Required monthly: $0.00 | Growth: ' + money(growthCurrent - current);
    }

    var pmt;
    if (r === 0) {
      pmt = (goal - current) / months;
    } else {
      pmt = (goal - growthCurrent) * r / (Math.pow(1 + r, months) - 1);
    }

    var totalContrib = pmt * months;
    var growth = goal - current - totalContrib;
    if (growth < 0) growth = 0;

    return 'Required monthly contribution: ' + money(pmt) +
           ' | Total contributions: ' + money(totalContrib) +
           ' | Growth: ' + money(growth);
  }

  /* ---------- Find Time to Reach mode ---------- */
  if (mode === 'time') {
    var goalT = num('goal');
    var pmtT = numOrZero('currentContribution');

    if (goalT <= 0) throw new Error('Savings goal must be greater than 0');

    if (current >= goalT) {
      return 'Goal already reached | Months to reach: 0 | Current savings: ' + money(current);
    }

    if (pmtT <= 0 && current <= 0) {
      throw new Error('With no current savings and no monthly contribution, the goal can never be reached');
    }

    if (pmtT <= 0 && r <= 0) {
      throw new Error('With no monthly contribution and a 0% return, the goal can never be reached');
    }

    var n;
    if (r === 0) {
      n = (goalT - current) / pmtT;
    } else {
      var x = (goalT * r + pmtT) / (current * r + pmtT);
      if (x <= 0 || !isFinite(x)) {
        throw new Error('Could not compute a valid timeline — check your inputs');
      }
      n = Math.log(x) / Math.log(1 + r);
    }

    if (!isFinite(n) || n < 0) {
      throw new Error('Could not compute a valid timeline — check your inputs');
    }
    if (n > 1200) {
      throw new Error('Goal would take more than 100 years at this rate — increase the contribution or the return');
    }

    var monthsNeeded = Math.ceil(n);
    var fvAtEnd = current * Math.pow(1 + r, monthsNeeded) +
      (r === 0 ? pmtT * monthsNeeded : pmtT * (Math.pow(1 + r, monthsNeeded) - 1) / r);

    return 'Months to reach goal: ' + monthsNeeded +
           ' | Exact (unrounded): ' + round(n, 1) + ' months' +
           ' | Balance at that point: ' + money(fvAtEnd) +
           ' | Total contributions: ' + money(pmtT * monthsNeeded);
  }

  /* ---------- Find Achievable Target mode ---------- */
  if (mode === 'target') {
    var monthsTarget = num('months');
    var pmtTarget = numOrZero('currentContribution');

    if (monthsTarget <= 0) throw new Error('Months must be greater than 0');

    var fvCurrent = current * Math.pow(1 + r, monthsTarget);
    var fvContrib = 0;
    if (pmtTarget > 0) {
      if (r === 0) {
        fvContrib = pmtTarget * monthsTarget;
      } else {
        fvContrib = pmtTarget * (Math.pow(1 + r, monthsTarget) - 1) / r;
      }
    }

    var totalFV = fvCurrent + fvContrib;
    var totalContribTarget = pmtTarget * monthsTarget;
    var growthTarget = totalFV - current - totalContribTarget;
    if (growthTarget < 0) growthTarget = 0;

    return 'Achievable balance in ' + monthsTarget + ' months: ' + money(totalFV) +
           ' | Starting balance grows to: ' + money(fvCurrent) +
           ' | Total contributions: ' + money(totalContribTarget) +
           ' | Growth: ' + money(growthTarget);
  }

  throw new Error('Unknown mode');
};