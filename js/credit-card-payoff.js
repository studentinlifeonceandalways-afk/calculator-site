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
  return active ? active.dataset.tab : 'minimum';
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

// Simulate a month-by-month payoff. paymentFn(balance) returns the payment for that month.
// Returns null if the payment never covers the monthly interest (or exceeds maxMonths).
function simulatePayoff(P, apr, paymentFn, maxMonths) {
  var r = apr / 100 / 12;
  var balance = P;
  var totalInterest = 0;
  var months = 0;
  var firstPayment = 0;
  var lastPayment = 0;

  while (balance > 0.005 && months < maxMonths) {
    var interest = balance * r;
    var payment = paymentFn(balance);
    if (payment <= interest) return null;
    if (payment > balance + interest) payment = balance + interest;
    balance = balance + interest - payment;
    totalInterest += interest;
    months += 1;
    if (months === 1) firstPayment = payment;
    lastPayment = payment;
  }

  if (balance > 0.005) return null;

  return {
    months: months,
    totalInterest: totalInterest,
    totalPaid: P + totalInterest,
    firstPayment: firstPayment,
    lastPayment: lastPayment
  };
}

window.calcCreditCardPayoff = function () {
  var mode = getActiveMode();
  var P = num('balance');
  var apr = num('apr');

  if (P <= 0) throw new Error('Balance must be greater than 0');
  if (apr <= 0) throw new Error('APR must be greater than 0');

  var r = apr / 100 / 12;

  /* ---------- Fixed Payment mode (original logic) ---------- */
  if (mode === 'fixed') {
    var M = num('monthlyPayment');
    if (M <= 0) throw new Error('Monthly payment must be greater than 0');

    var monthlyInterest = P * r;
    if (M <= monthlyInterest) {
      throw new Error('Payment must exceed monthly interest (' + money(monthlyInterest) + ') to ever pay off the balance');
    }

    var months = Math.ceil(-Math.log(1 - (P * r) / M) / Math.log(1 + r));
    var total = M * months;
    var interest = total - P;

    return 'Months to payoff: ' + months +
           ' | Total interest: ' + money(interest) +
           ' | Total repaid: ' + money(total);
  }

  var pct = numOrZero('minPaymentPct');
  if (pct <= 0) pct = 2;

  var minPaymentFn = function (bal) { return bal * pct / 100; };

  /* ---------- Minimum Payment mode (default) ---------- */
  if (mode === 'minimum') {
    var res = simulatePayoff(P, apr, minPaymentFn, 1200);
    if (!res) {
      throw new Error('A minimum payment of ' + round(pct, 2) + '% of the balance does not cover the monthly interest at this APR — the balance would never be paid off');
    }

    return 'Minimum payment: ' + round(pct, 2) + '% of balance' +
           ' | First payment: ' + money(res.firstPayment) +
           ' | Months to payoff: ' + res.months +
           ' | Total interest: ' + money(res.totalInterest) +
           ' | Total repaid: ' + money(res.totalPaid);
  }

  /* ---------- Extra Payment mode ---------- */
  if (mode === 'extra') {
    var extra = numOrZero('extraPayment');
    if (extra <= 0) throw new Error('Extra monthly payment must be greater than 0');

    var extraFn = function (bal) { return bal * pct / 100 + extra; };
    var withExtra = simulatePayoff(P, apr, extraFn, 1200);
    if (!withExtra) {
      throw new Error('Payment must exceed monthly interest (' + money(P * r) + ') to ever pay off the balance');
    }

    var base = simulatePayoff(P, apr, minPaymentFn, 1200);

    var out = 'Extra payment: ' + money(extra) + '/month' +
              ' | First payment: ' + money(withExtra.firstPayment) +
              ' | Months to payoff: ' + withExtra.months +
              ' | Total interest: ' + money(withExtra.totalInterest) +
              ' | Total repaid: ' + money(withExtra.totalPaid);

    if (base) {
      out += ' | Interest saved vs minimum-only: ' + money(base.totalInterest - withExtra.totalInterest) +
             ' | Months saved: ' + (base.months - withExtra.months);
    } else {
      out += ' | Note: minimum-only payments would never pay off the balance at this APR';
    }

    return out;
  }

  throw new Error('Unknown mode');
};