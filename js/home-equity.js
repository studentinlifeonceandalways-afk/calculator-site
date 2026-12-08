window.calcHomeEquity = function () {
  var value = num('value');
  var loan1 = num('loan1');
  var loan2 = num('loan2');

  if (value <= 0) throw new Error('Home value must be greater than 0');
  if (loan1 < 0) throw new Error('First mortgage balance cannot be negative');
  if (loan2 < 0) throw new Error('Other secured balances cannot be negative');

  var totalDebt = loan1 + loan2;
  var equity = value - totalDebt;
  var ltv = (loan1 / value) * 100;
  var cltv = (totalDebt / value) * 100;

  return 'Total equity: ' + money(equity) +
    ' | LTV: ' + round(ltv, 2) + '%' +
    ' | CLTV: ' + round(cltv, 2) + '%';
};
