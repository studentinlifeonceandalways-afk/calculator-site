window.calcMarkup = function () {
  var cost = num('cost');
  var markup = num('markup');
  if (cost <= 0) throw new Error('Unit cost must be greater than 0');
  if (markup < 0) throw new Error('Markup cannot be negative');
  var price = cost * (1 + markup / 100);
  var profit = price - cost;
  var margin = price > 0 ? (profit / price) * 100 : 0;
  return 'Selling price: ' + money(price) + ' | Profit per unit: ' + money(profit) + ' | Equivalent margin: ' + round(margin, 2) + '%';
};
