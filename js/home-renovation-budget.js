window.calcHomeRenovationBudget = function () {
  var materials = num('materials');
  var labor = num('labor');
  var fixtures = num('fixtures');
  var permits = num('permits');
  var contingency = num('contingency');

  if (materials < 0 || labor < 0 || fixtures < 0) {
    throw new Error('Cost line items cannot be negative');
  }
  if (permits < 0) throw new Error('Permit fees cannot be negative');
  if (contingency < 0) throw new Error('Contingency percentage cannot be negative');

  var subtotal = materials + labor + fixtures;
  if (subtotal <= 0) throw new Error('Enter at least one renovation cost greater than 0');

  var contingencyAmount = subtotal * contingency / 100;
  var total = subtotal + contingencyAmount + permits;

  return 'Subtotal: ' + money(subtotal) +
    ' | Contingency (' + round(contingency, 1) + '%): ' + money(contingencyAmount) +
    ' | Permits: ' + money(permits) +
    ' | Total budget: ' + money(total);
};
