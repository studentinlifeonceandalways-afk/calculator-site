// Mode tab initialization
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
        var em = el.dataset.mode;
        el.style.display = (em === mode || em === 'all') ? '' : 'none';
      });
    });
  });
  tabs[0].click();
})();

function getActiveMode() {
  var active = document.querySelector('.mode-tab.active');
  return active ? active.dataset.tab : 'basic';
}

// Read optional field; return 0 if missing or empty
function numOrZero(id) {
  var el = document.getElementById(id);
  if (!el) return 0;
  var val = (el.value || '').trim();
  if (val === '') return 0;
  var parsed = parseFloat(val);
  if (isNaN(parsed) || parsed < 0) return 0;
  return parsed;
}

window.calcMortgage = function () {
  var mode = getActiveMode();

  var loan = num('loan');
  var rate = num('rate');
  var years = num('years');

  if (loan <= 0) throw new Error('Loan amount must be greater than 0');
  if (rate < 0) throw new Error('Interest rate cannot be negative');
  if (years <= 0) throw new Error('Loan term must be greater than 0');

  var monthlyRate = rate / 100 / 12;
  var numPayments = years * 12;
  var monthlyPayment;

  if (monthlyRate === 0) {
    monthlyPayment = loan / numPayments;
  } else {
    var factor = Math.pow(1 + monthlyRate, numPayments);
    monthlyPayment = loan * monthlyRate * factor / (factor - 1);
  }

  var totalInterest = monthlyPayment * numPayments - loan;

  if (mode === 'basic') {
    return 'Monthly payment (P&I): ' + money(monthlyPayment) +
      ' | Total interest: ' + money(totalInterest) +
      ' | Total of ' + numPayments + ' payments: ' + money(monthlyPayment * numPayments);
  }

  if (mode === 'with-taxes') {
    var propertyTax = numOrZero('propertyTax');
    var insurance = numOrZero('insurance');
    var pmiRate = numOrZero('pmiRate');

    var monthlyTax = propertyTax / 12;
    var monthlyInsurance = insurance / 12;
    var monthlyPMI = (loan * pmiRate / 100) / 12;
    var totalMonthly = monthlyPayment + monthlyTax + monthlyInsurance + monthlyPMI;

    return 'Total monthly payment (PITI): ' + money(totalMonthly) +
      ' | Principal & interest: ' + money(monthlyPayment) +
      ' | Property tax: ' + money(monthlyTax) +
      ' | Insurance: ' + money(monthlyInsurance) +
      ' | PMI: ' + money(monthlyPMI);
  }

  if (mode === 'extra-payments') {
    var extra = num('extraPayment');
    if (extra <= 0) throw new Error('Extra payment must be greater than 0');

    var totalPayment = monthlyPayment + extra;
    var balance = loan;
    var months = 0;
    var totalInterestNew = 0;
    var maxMonths = numPayments * 2;

    while (balance > 0 && months < maxMonths) {
      var interest = balance * monthlyRate;
      var principalPart = totalPayment - interest;
      if (principalPart <= 0) throw new Error('Payment is too small to pay off the loan');
      if (principalPart > balance) principalPart = balance;
      balance -= principalPart;
      totalInterestNew += interest;
      months++;
    }

    var interestSaved = totalInterest - totalInterestNew;
    var monthsSaved = numPayments - months;
    var yearsSaved = Math.floor(monthsSaved / 12);
    var remMonths = monthsSaved % 12;

    var payoffYr = Math.floor(months / 12);
    var payoffMo = months % 12;

    return 'New monthly payment: ' + money(totalPayment) +
      ' | Payoff time: ' + payoffYr + ' yr ' + payoffMo + ' mo (was ' + years + ' yr)' +
      ' | Interest saved: ' + money(interestSaved) +
      ' | Time saved: ' + yearsSaved + ' yr ' + remMonths + ' mo';
  }

  throw new Error('Unknown mode');
};