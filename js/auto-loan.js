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

function numOrZero(id) {
  var el = document.getElementById(id);
  if (!el) return 0;
  var val = (el.value || '').trim();
  if (val === '') return 0;
  var parsed = parseFloat(val);
  if (isNaN(parsed) || parsed < 0) return 0;
  return parsed;
}

function autoLoanPayment(P, annualRate, n) {
  if (annualRate === 0) return P / n;
  var r = annualRate / 100 / 12;
  var pow = Math.pow(1 + r, n);
  return P * r * pow / (pow - 1);
}

window.calcAutoLoan = function () {
  var mode = getActiveMode();
  var P = num('amount');
  var annualRate = num('rate');
  var n = num('months');

  if (P <= 0) throw new Error('Amount financed must be greater than 0');
  if (annualRate < 0) throw new Error('Interest rate cannot be negative');
  if (n <= 0 || Math.floor(n) !== n) throw new Error('Loan term must be a whole number of months');

  if (mode === 'basic') {
    var monthly = autoLoanPayment(P, annualRate, n);
    var total = monthly * n;
    var interest = total - P;
    return 'Monthly payment: ' + money(monthly) +
           ' | Total paid: ' + money(total) +
           ' | Total interest: ' + money(interest);
  }

  if (mode === 'trade-in') {
    var tradeInValue = numOrZero('tradeInValue');
    var tradeInOwed = numOrZero('tradeInOwed');
    var netEquity = tradeInValue - tradeInOwed;
    var adjustedP = P - netEquity;
    if (adjustedP <= 0) throw new Error('Trade-in equity meets or exceeds the amount financed — no loan needed');
    var monthlyT = autoLoanPayment(adjustedP, annualRate, n);
    var totalT = monthlyT * n;
    var interestT = totalT - adjustedP;
    var equityText = netEquity >= 0
      ? 'Net trade equity: ' + money(netEquity)
      : 'Negative equity rolled in: ' + money(Math.abs(netEquity));
    return equityText +
           ' | Adjusted amount financed: ' + money(adjustedP) +
           ' | Monthly payment: ' + money(monthlyT) +
           ' | Total paid: ' + money(totalT) +
           ' | Total interest: ' + money(interestT);
  }

  if (mode === 'with-taxes') {
    var salesTaxRate = numOrZero('salesTaxRate');
    var docFees = numOrZero('docFees');
    var salesTax = P * salesTaxRate / 100;
    var totalFinanced = P + salesTax + docFees;
    var monthlyX = autoLoanPayment(totalFinanced, annualRate, n);
    var totalX = monthlyX * n;
    var interestX = totalX - totalFinanced;
    return 'Sales tax: ' + money(salesTax) +
           ' | Doc/title fees: ' + money(docFees) +
           ' | Total financed: ' + money(totalFinanced) +
           ' | Monthly payment: ' + money(monthlyX) +
           ' | Total interest: ' + money(interestX) +
           ' | Total paid: ' + money(totalX);
  }

  throw new Error('Unknown mode');
};