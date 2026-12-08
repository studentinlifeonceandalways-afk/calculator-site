window.calcInventoryTurnover = function () {
  var cogs = num('cogs');
  var avgInventory = num('avgInventory');
  if (cogs <= 0) throw new Error('COGS must be greater than 0');
  if (avgInventory <= 0) throw new Error('Average inventory value must be greater than 0');
  var turns = cogs / avgInventory;
  var days = 365 / turns;
  return 'Inventory turns per year: ' + round(turns, 2) + ' | Days in inventory: ' + round(days, 1);
};
