window.calcPropertyTax = function () {
  var assessed = num('assessed');
  var mills = num('mills');

  if (assessed <= 0) throw new Error('Assessed value must be greater than 0');
  if (mills < 0) throw new Error('Tax rate cannot be negative');

  var annual = (assessed / 1000) * mills;
  var monthly = annual / 12;
  var effectivePct = mills / 10;

  return 'Annual property tax: ' + money(annual) +
    ' | Monthly: ' + money(monthly) +
    ' | Effective rate: ' + round(effectivePct, 3) + '% of assessed value';
};
