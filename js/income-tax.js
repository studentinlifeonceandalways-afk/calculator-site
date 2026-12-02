window.calcIncomeTax = function () {
  var gross = num('income');
  var filingEl = document.getElementById('filing');
  var filing = filingEl ? filingEl.value : 'single';

  if (gross <= 0) throw new Error('Income must be greater than 0');

  var stdDeduction = filing === 'mfj' ? 29200 : 14600;
  var taxable = Math.max(0, gross - stdDeduction);

  var brackets;
  if (filing === 'mfj') {
    brackets = [
      [23200, 0.10], [94300, 0.12], [201050, 0.22], [383900, 0.24],
      [487450, 0.32], [731200, 0.35], [Infinity, 0.37]
    ];
  } else {
    brackets = [
      [11600, 0.10], [47150, 0.12], [100525, 0.22], [191950, 0.24],
      [243725, 0.32], [609350, 0.35], [Infinity, 0.37]
    ];
  }

  var tax = 0;
  var prev = 0;
  for (var i = 0; i < brackets.length; i++) {
    var cap = brackets[i][0];
    var rate = brackets[i][1];
    if (taxable > prev) {
      var slice = Math.min(taxable, cap) - prev;
      tax += slice * rate;
      prev = cap;
    } else break;
  }

  var effRate = gross > 0 ? (tax / gross) * 100 : 0;
  var afterTax = gross - tax;

  return 'Taxable income: ' + money(taxable) +
         ' | Federal tax: ' + money(tax) +
         ' | Effective rate: ' + round(effRate, 2) + '%' +
         ' | After-tax: ' + money(afterTax);
};
