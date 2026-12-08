window.calcInvoiceTotal = function () {
  var subtotal = num('subtotal');
  var taxRate = num('taxRate');
  var discountPct = num('discountPercent');
  var shipping = num('shipping');
  if (subtotal < 0) throw new Error('Subtotal cannot be negative');
  if (taxRate < 0) throw new Error('Tax rate cannot be negative');
  if (discountPct < 0 || discountPct > 100) throw new Error('Discount must be between 0 and 100');
  if (shipping < 0) throw new Error('Shipping cannot be negative');
  var discountAmt = subtotal * (discountPct / 100);
  var discounted = subtotal - discountAmt;
  var tax = discounted * (taxRate / 100);
  var total = discounted + tax + shipping;
  return 'Discount: ' + money(discountAmt) + ' | Tax: ' + money(tax) + ' | Invoice total: ' + money(total);
};
