window.calcRefinanceBreakeven = function () {
  var balance = num('balance');
  var oldRate = num('oldRate');
  var oldYears = num('oldYears');
  var newRate = num('newRate');
  var newYears = num('newYears');
  var costs = num('closingCosts');

  if (balance <= 0) throw new Error('Loan balance must be greater than 0');
  if (oldRate <= 0) throw new Error('Current rate must be greater than 0');
  if (oldYears <= 0) throw new Error('Remaining term must be greater than 0');
  if (newRate <= 0) throw new Error('New rate must be greater than 0');
  if (newYears <= 0) throw new Error('New term must be greater than 0');
  if (costs < 0) throw new Error('Closing costs cannot be negative');

  function payment(P, annualRate, years) {
    var r = annualRate / 100 / 12;
    var n = years * 12;
    return P * r / (1 - Math.pow(1 + r, -n));
  }

  var oldPay = payment(balance, oldRate, oldYears);
  var newPay = payment(balance, newRate, newYears);
  var savings = oldPay - newPay;

  if (savings <= 0) {
    throw new Error('New payment is not lower than current — refinance does not save money');
  }

  var breakeven = costs / savings;

  return 'Old payment: ' + money(oldPay) +
         ' | New payment: ' + money(newPay) +
         ' | Monthly savings: ' + money(savings) +
         ' | Break-even: ' + round(breakeven, 1) + ' months';
};
