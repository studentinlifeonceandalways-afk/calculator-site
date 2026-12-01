window.calcStudentLoan = function () {
  var P = num('balance');
  var apr = num('apr');
  var years = num('years');

  if (P <= 0) throw new Error('Loan balance must be greater than 0');
  if (apr <= 0) throw new Error('APR must be greater than 0');
  if (years <= 0) throw new Error('Term must be greater than 0');

  var r = apr / 100 / 12;
  var n = years * 12;
  var payment = P * r / (1 - Math.pow(1 + r, -n));
  var total = payment * n;
  var interest = total - P;

  return 'Monthly payment: ' + money(payment) +
         ' | Total interest: ' + money(interest) +
         ' | Total repaid: ' + money(total);
};
