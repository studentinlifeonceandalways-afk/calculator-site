window.calcMortgageAffordability = function () {
  var income = num('annualIncome');
  var debts = num('monthlyDebts');
  var down = num('downPayment');
  var rate = num('interestRate');
  var years = num('loanTerm');

  if (income <= 0) throw new Error('Annual income must be greater than 0');
  if (debts < 0) throw new Error('Monthly debts cannot be negative');
  if (down < 0) throw new Error('Down payment cannot be negative');
  if (rate <= 0) throw new Error('Interest rate must be greater than 0');
  if (years <= 0) throw new Error('Loan term must be greater than 0');

  var monthlyIncome = income / 12;
  var frontEnd = 0.28 * monthlyIncome;
  var backEnd = 0.36 * monthlyIncome - debts;
  var budget = Math.min(frontEnd, backEnd);
  if (budget <= 0) throw new Error('Debts are too high relative to income for this rule');

  var r = rate / 100 / 12;
  var n = years * 12;
  var maxLoan = budget * (1 - Math.pow(1 + r, -n)) / r;
  var maxHome = maxLoan + down;

  return 'Max monthly housing: ' + money(budget) +
         ' | Max loan: ' + money(maxLoan) +
         ' | Max home price: ' + money(maxHome);
};
