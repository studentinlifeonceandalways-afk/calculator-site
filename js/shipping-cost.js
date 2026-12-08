window.calcShippingCost = function () {
  var base = num('baseRate');
  var perPackage = num('perPackageRate');
  var units = num('unitsShipped');
  var surcharge = num('fuelSurcharge');
  if (base < 0) throw new Error('Base rate cannot be negative');
  if (perPackage < 0) throw new Error('Per-package rate cannot be negative');
  if (units <= 0) throw new Error('Packages shipped must be greater than 0');
  if (surcharge < 0) throw new Error('Fuel surcharge cannot be negative');
  var preSurcharge = base + perPackage * units;
  var surchargeAmt = preSurcharge * (surcharge / 100);
  var total = preSurcharge + surchargeAmt;
  return 'Pre-surcharge subtotal: ' + money(preSurcharge) + ' | Fuel surcharge: ' + money(surchargeAmt) + ' | Total shipping cost: ' + money(total);
};
