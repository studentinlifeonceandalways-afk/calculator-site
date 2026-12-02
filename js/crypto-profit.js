window.calcCryptoProfit = function () {
  var qty = num('quantity');
  var buy = num('buyPrice');
  var sell = num('sellPrice');
  var buyFee = num('buyFee');
  var sellFee = num('sellFee');

  if (qty <= 0) throw new Error('Quantity must be greater than 0');
  if (buy <= 0) throw new Error('Buy price must be greater than 0');
  if (sell <= 0) throw new Error('Sell price must be greater than 0');
  if (buyFee < 0 || buyFee > 20) throw new Error('Buy fee must be between 0 and 20');
  if (sellFee < 0 || sellFee > 20) throw new Error('Sell fee must be between 0 and 20');

  var costBasis = qty * buy * (1 + buyFee / 100);
  var proceeds = qty * sell * (1 - sellFee / 100);
  var profit = proceeds - costBasis;
  var roi = costBasis > 0 ? (profit / costBasis) * 100 : 0;

  return 'Cost basis: ' + money(costBasis) +
         ' | Net proceeds: ' + money(proceeds) +
         ' | Profit: ' + money(profit) +
         ' | ROI: ' + round(roi, 2) + '%';
};
