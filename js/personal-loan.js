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

window.calcPersonalLoan = function () {
  var mode = getActiveMode();
  var principal = num('loanAmount');
  var apr = num('apr');
  var years = num('termYears');

  if (principal <= 0) throw new Error('Loan amount must be greater than 0');
  if (apr <= 0) throw new Error('APR must be greater than 0');
  if (years <= 0) throw new Error('Term must be greater than 0');

  var r = apr / 100 / 12;
  var n = years * 12;
  var payment = principal * r / (1 - Math.pow(1 + r, -n));
  var totalPaid = payment * n;
  var totalInterest = totalPaid - principal;

  /* ---------- Standard mode (original logic) ---------- */
  if (mode === 'standard') {
    return 'Monthly payment: ' + money(payment) +
           ' | Total interest: ' + money(totalInterest) +
           ' | Total repaid: ' + money(totalPaid);
  }

  /* ---------- With Origination Fee mode ---------- */
  if (mode === 'fee') {
    var feePct = numOrZero('originationFee');
    if (feePct >= 100) throw new Error('Origination fee must be less than 100% of the loan');

    var feeAmount = principal * feePct / 100;
    var netProceeds = principal - feeAmount;

    return 'Origination fee: ' + money(feeAmount) + ' (' + round(feePct, 2) + '%)' +
           ' | Net amount received: ' + money(netProceeds) +
           ' | Monthly payment: ' + money(payment) +
           ' | Total interest: ' + money(totalInterest) +
           ' | Total repaid: ' + money(totalPaid);
  }

  /* ---------- With Extra Payments mode ---------- */
  if (mode === 'extra') {
    var extra = numOrZero('extraPayment');
    if (extra <= 0) throw new Error('Extra monthly payment must be greater than 0');

    var newPayment = payment + extra;
    var monthlyInterest = principal * r;
    if (newPayment <= monthlyInterest) {
      throw new Error('Payment must exceed monthly interest (' + money(monthlyInterest) + ') to ever pay off the loan');
    }

    var months = Math.ceil(-Math.log(1 - (principal * r) / newPayment) / Math.log(1 + r));
    var totalWithExtra = newPayment * months;
    var interestWithExtra = totalWithExtra - principal;
    var interestSaved = totalInterest - interestWithExtra;
    var monthsSaved = n - months;

    return 'Monthly payment with extra: ' + money(newPayment) +
           ' | Extra per month: ' + money(extra) +
           ' | Months to payoff: ' + months +
           ' | Total interest: ' + money(interestWithExtra) +
           ' | Interest saved: ' + money(interestSaved) +
           ' | Months saved: ' + monthsSaved;
  }

  throw new Error('Unknown mode');
};