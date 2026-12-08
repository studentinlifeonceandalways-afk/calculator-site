window.calcPricing = function () {
  var cost = num('unitCost');
  var margin = num('targetMargin');
  var volume = num('volume');
  var fixed = num('fixedCosts');
  if (cost <= 0) throw new Error('Unit cost must be greater than 0');
  if (margin <= 0 || margin >= 100) throw new Error('Target margin must be between 0 and 100');
  if (volume <= 0) throw new Error('Expected volume must be greater than 0');
  if (fixed < 0) throw new Error('Fixed costs cannot be negative');
  var price = cost / (1 - margin / 100);
  var profitPerUnit = price - cost;
  var totalProfit = (profitPerUnit * volume) - fixed;
  var breakEvenUnits = profitPerUnit > 0 ? Math.ceil(fixed / profitPerUnit) : 0;
  return 'Recommended price: ' + money(price) + ' | Profit per unit: ' + money(profitPerUnit) + ' | Break-even units: ' + breakEvenUnits + ' | Profit at ' + volume + ' units: ' + money(totalProfit);
};
