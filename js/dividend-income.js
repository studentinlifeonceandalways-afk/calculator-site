window.calcDividendIncome = function () {
  var shares = num('shares');
  var dps = num('dividendPerShare');
  var price = num('pricePerShare');

  if (shares <= 0) throw new Error('Shares must be greater than 0');
  if (dps < 0) throw new Error('Dividend per share cannot be negative');
  if (price <= 0) throw new Error('Share price must be greater than 0');

  var annual = shares * dps;
  var quarterly = annual / 4;
  var monthly = annual / 12;
  var yieldPct = dps / price * 100;

  return 'Annual: ' + money(annual) +
         ' | Quarterly: ' + money(quarterly) +
         ' | Monthly: ' + money(monthly) +
         ' | Yield: ' + round(yieldPct, 2) + '%';
};
