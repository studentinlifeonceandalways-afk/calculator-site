window.calcMoveCost = function () {
  var base = num('base');
  var miles = num('miles');
  var perMile = num('perMile');
  var packing = num('packing');
  var deposits = num('deposits');
  var contingency = num('contingency');

  if (base < 0) throw new Error('Base rate cannot be negative');
  if (miles < 0) throw new Error('Distance or hours cannot be negative');
  if (perMile < 0) throw new Error('Per-mile or hourly rate cannot be negative');
  if (packing < 0) throw new Error('Packing costs cannot be negative');
  if (deposits < 0) throw new Error('Deposits and fees cannot be negative');
  if (contingency < 0) throw new Error('Contingency percentage cannot be negative');

  var distanceComponent = miles * perMile;
  var subtotal = base + distanceComponent + packing + deposits;
  if (subtotal <= 0) throw new Error('Enter at least one moving cost greater than 0');

  var contingencyAmount = subtotal * contingency / 100;
  var total = subtotal + contingencyAmount;

  return 'Distance component: ' + money(distanceComponent) +
    ' | Subtotal: ' + money(subtotal) +
    ' | Contingency (' + round(contingency, 1) + '%): ' + money(contingencyAmount) +
    ' | Total move cost: ' + money(total);
};
