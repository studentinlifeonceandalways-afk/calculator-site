window.calcSavingsGoal = function () {
  var goal = num('goal');
  var current = num('current');
  var months = num('months');
  var annual = num('annualReturn');

  if (goal <= 0) throw new Error('Savings goal must be greater than 0');
  if (current < 0) throw new Error('Current savings cannot be negative');
  if (months <= 0) throw new Error('Months must be greater than 0');
  if (annual < 0) throw new Error('Annual return cannot be negative');

  var r = annual / 100 / 12;
  var growthCurrent = current * Math.pow(1 + r, months);

  if (growthCurrent >= goal) {
    return 'Current savings alone reach the goal | Required monthly: $0.00 | Growth: ' + money(growthCurrent - current);
  }

  var pmt;
  if (r === 0) {
    pmt = (goal - current) / months;
  } else {
    pmt = (goal - growthCurrent) * r / (Math.pow(1 + r, months) - 1);
  }

  var totalContrib = pmt * months;
  var growth = goal - current - totalContrib;
  if (growth < 0) growth = 0;

  return 'Required monthly contribution: ' + money(pmt) +
         ' | Total contributions: ' + money(totalContrib) +
         ' | Growth: ' + money(growth);
};
