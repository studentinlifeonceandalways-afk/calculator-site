window.calcFreelanceRate = function () {
  var target = num('target');
  var expenses = num('expenses');
  var billable = num('billableHours');
  var weeks = num('weeks');
  var tax = num('taxRate');

  if (target <= 0) throw new Error('Target income must be greater than 0');
  if (expenses < 0) throw new Error('Expenses cannot be negative');
  if (billable <= 0) throw new Error('Billable hours must be greater than 0');
  if (weeks <= 0) throw new Error('Weeks must be greater than 0');
  if (tax < 0 || tax >= 100) throw new Error('Tax rate must be between 0 and 100');

  var gross = (target + expenses) / (1 - tax / 100);
  var totalBillable = billable * weeks;
  var rate = gross / totalBillable;

  return 'Gross revenue needed: ' + money(gross) +
         ' | Billable hours/year: ' + Math.round(totalBillable) +
         ' | Required hourly rate: ' + money(rate);
};
