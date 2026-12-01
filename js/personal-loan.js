window.calcPersonalLoan = function () {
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

  return 'Monthly payment: ' + money(payment) +
         ' | Total interest: ' + money(totalInterest) +
         ' | Total repaid: ' + money(totalPaid);
};
