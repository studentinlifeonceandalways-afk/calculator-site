window.calcInflation = function () {
  var amount = num('amount');
  var years = num('years');
  var rate = num('rate');

  if (amount <= 0) throw new Error('Amount must be greater than 0');
  if (years <= 0) throw new Error('Years must be greater than 0');
  if (rate < 0) throw new Error('Inflation rate cannot be negative');

  var factor = Math.pow(1 + rate / 100, years);
  var future = amount * factor;
  var real = amount / factor;
  var lossPct = (1 - 1 / factor) * 100;

  return 'Future cost: ' + money(future) +
         ' | Real value: ' + money(real) +
         ' | Purchasing power lost: ' + round(lossPct, 2) + '%';
};
