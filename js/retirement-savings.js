window.calcRetirementSavings = function () {
  var P = num('currentSavings');
  var PMT = num('monthlyContribution');
  var annual = num('annualReturn');
  var years = num('years');

  if (P < 0) throw new Error('Current savings cannot be negative');
  if (PMT < 0) throw new Error('Monthly contribution cannot be negative');
  if (annual < 0) throw new Error('Annual return cannot be negative');
  if (years <= 0) throw new Error('Years must be greater than 0');

  var r = annual / 100 / 12;
  var n = years * 12;
  var fvCurrent = P * Math.pow(1 + r, n);
  var fvContrib = r === 0 ? PMT * n : PMT * (Math.pow(1 + r, n) - 1) / r;
  var fv = fvCurrent + fvContrib;
  var totalContrib = P + PMT * n;
  var growth = fv - totalContrib;

  return 'Projected nest egg: ' + money(fv) +
         ' | Total contributions: ' + money(totalContrib) +
         ' | Growth: ' + money(growth);
};
