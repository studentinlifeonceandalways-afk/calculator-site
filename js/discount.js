window.calcDiscount = function () {
  var price = num('originalPrice');
  var disc = num('discountPercent');
  var cost = num('unitCost');
  if (price <= 0) throw new Error('Original price must be greater than 0');
  if (disc < 0 || disc > 100) throw new Error('Discount must be between 0 and 100');
  if (cost < 0) throw new Error('Unit cost cannot be negative');
  var finalPrice = price * (1 - disc / 100);
  var saved = price - finalPrice;
  var marginBefore = ((price - cost) / price) * 100;
  var marginAfter = finalPrice > 0 ? ((finalPrice - cost) / finalPrice) * 100 : 0;
  return 'Final price: ' + money(finalPrice) + ' | Amount saved: ' + money(saved) + ' | Margin before: ' + round(marginBefore, 2) + '% | Margin after: ' + round(marginAfter, 2) + '%';
};
