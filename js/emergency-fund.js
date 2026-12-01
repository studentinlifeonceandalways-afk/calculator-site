window.calcEmergencyFund = function () {
  var expenses = num('monthlyExpenses');
  var months = num('monthsCoverage');
  var current = num('currentFund');
  var buildMonths = num('monthsToBuild');

  if (expenses <= 0) throw new Error('Monthly expenses must be greater than 0');
  if (months <= 0) throw new Error('Months of coverage must be greater than 0');
  if (current < 0) throw new Error('Current fund cannot be negative');
  if (buildMonths <= 0) throw new Error('Months to build must be greater than 0');

  var target = expenses * months;
  var shortfall = Math.max(0, target - current);
  var monthly = shortfall / buildMonths;

  return 'Target fund: ' + money(target) +
         ' | Shortfall: ' + money(shortfall) +
         ' | Monthly savings needed: ' + money(monthly);
};
