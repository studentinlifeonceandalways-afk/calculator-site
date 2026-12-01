window.calcCreditCardPayoff = function () {
  var P = num('balance');
  var apr = num('apr');
  var M = num('monthlyPayment');

  if (P <= 0) throw new Error('Balance must be greater than 0');
  if (apr <= 0) throw new Error('APR must be greater than 0');
  if (M <= 0) throw new Error('Monthly payment must be greater than 0');

  var r = apr / 100 / 12;
  var monthlyInterest = P * r;
  if (M <= monthlyInterest) {
    throw new Error('Payment must exceed monthly interest (' + money(monthlyInterest) + ') to ever pay off the balance');
  }

  var months = -Math.log(1 - (P * r) / M) / Math.log(1 + r);
  months = Math.ceil(months);
  var total = M * months;
  var interest = total - P;

  return 'Months to payoff: ' + months +
         ' | Total interest: ' + money(interest) +
         ' | Total repaid: ' + money(total);
};
