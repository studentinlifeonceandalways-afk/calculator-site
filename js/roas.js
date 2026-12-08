window.calcRoas = function () {
  var spend = num('adSpend');
  var revenue = num('revenue');
  var margin = num('grossMargin');
  if (spend <= 0) throw new Error('Ad spend must be greater than 0');
  if (revenue < 0) throw new Error('Revenue cannot be negative');
  if (margin < 0 || margin > 100) throw new Error('Gross margin must be between 0 and 100');
  var roas = revenue / spend;
  var breakEven = margin > 0 ? 1 / (margin / 100) : 0;
  var grossProfit = revenue * (margin / 100);
  var netProfit = grossProfit - spend;
  return 'ROAS: ' + round(roas, 2) + 'x | Break-even ROAS: ' + round(breakEven, 2) + 'x | Net profit from ads: ' + money(netProfit);
};
