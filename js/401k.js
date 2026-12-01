window.calc401k = function () {
  var balance = num('currentBalance');
  var contrib = num('monthlyContribution');
  var matchPct = num('matchPercent');
  var capPct = num('matchCap');
  var salary = num('annualSalary');
  var annual = num('annualReturn');
  var years = num('years');

  if (balance < 0) throw new Error('Current balance cannot be negative');
  if (contrib < 0) throw new Error('Contribution cannot be negative');
  if (matchPct < 0) throw new Error('Match percent cannot be negative');
  if (capPct < 0) throw new Error('Match cap cannot be negative');
  if (salary <= 0) throw new Error('Annual salary must be greater than 0');
  if (annual < 0) throw new Error('Annual return cannot be negative');
  if (years <= 0) throw new Error('Years must be greater than 0');

  var monthlySalary = salary / 12;
  var maxMatch = monthlySalary * (capPct / 100);
  var match = Math.min(contrib * (matchPct / 100), maxMatch);

  var r = annual / 100 / 12;
  var n = years * 12;
  var totalMonthly = contrib + match;
  var fvCurrent = balance * Math.pow(1 + r, n);
  var fvContrib = r === 0 ? totalMonthly * n : totalMonthly * (Math.pow(1 + r, n) - 1) / r;
  var fv = fvCurrent + fvContrib;

  var employeeTotal = balance + contrib * n;
  var matchTotal = match * n;
  var growth = fv - employeeTotal - matchTotal;

  return 'Projected balance: ' + money(fv) +
         ' | Employee contributions: ' + money(employeeTotal) +
         ' | Employer match: ' + money(matchTotal) +
         ' | Growth: ' + money(growth);
};
