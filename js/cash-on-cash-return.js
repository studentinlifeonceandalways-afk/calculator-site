window.calcCashOnCashReturn = function () {
  var price = num('price');
  var loan = num('loan');
  var closing = num('closing');
  var rehab = num('rehab');
  var cashflow = num('cashflow');
  var noi = num('noi');

  if (price <= 0) throw new Error('Purchase price must be greater than 0');
  if (loan < 0) throw new Error('Loan amount cannot be negative');
  if (loan >= price) throw new Error('Loan amount must be less than the purchase price');
  if (closing < 0) throw new Error('Closing costs cannot be negative');
  if (rehab < 0) throw new Error('Rehab costs cannot be negative');
  if (noi < 0) throw new Error('Net operating income cannot be negative');

  var cashInvested = price - loan + closing + rehab;
  if (cashInvested <= 0) throw new Error('Total cash invested must be greater than 0');

  var coc = (cashflow / cashInvested) * 100;
  var cap = (noi / price) * 100;

  return 'Cash invested: ' + money(cashInvested) +
    ' | Cash-on-cash return: ' + round(coc, 2) + '%' +
    ' | Cap rate: ' + round(cap, 2) + '%';
};
