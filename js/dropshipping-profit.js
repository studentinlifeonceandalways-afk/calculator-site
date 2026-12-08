window.calcDropshippingProfit = function () {
  var sellingPrice = num('sellingPrice');
  var productCost = num('productCost');
  var shipping = num('shippingCost');
  var feePct = num('platformFee');
  var adCost = num('adCost');
  if (sellingPrice <= 0) throw new Error('Selling price must be greater than 0');
  if (productCost < 0) throw new Error('Product cost cannot be negative');
  if (shipping < 0) throw new Error('Shipping cost cannot be negative');
  if (feePct < 0 || feePct > 100) throw new Error('Platform fee must be between 0 and 100');
  if (adCost < 0) throw new Error('Ad cost cannot be negative');
  var feeAmt = sellingPrice * (feePct / 100);
  var totalCosts = productCost + shipping + feeAmt + adCost;
  var netProfit = sellingPrice - totalCosts;
  var marginPct = (netProfit / sellingPrice) * 100;
  return 'Platform fee: ' + money(feeAmt) + ' | Total costs: ' + money(totalCosts) + ' | Net profit per unit: ' + money(netProfit) + ' | Margin: ' + round(marginPct, 2) + '%';
};
