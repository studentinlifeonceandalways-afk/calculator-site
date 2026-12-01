window.calcRothVsTraditional = function () {
  var C = num('annualContribution');
  var tNow = num('currentTaxRate');
  var tRet = num('retirementTaxRate');
  var annual = num('annualReturn');
  var years = num('years');

  if (C <= 0) throw new Error('Annual contribution must be greater than 0');
  if (tNow < 0 || tNow > 60) throw new Error('Current tax rate must be between 0 and 60');
  if (tRet < 0 || tRet > 60) throw new Error('Retirement tax rate must be between 0 and 60');
  if (annual < 0) throw new Error('Annual return cannot be negative');
  if (years <= 0) throw new Error('Years must be greater than 0');

  var r = annual / 100;
  var factor = r === 0 ? years : (Math.pow(1 + r, years) - 1) / r;

  // Roth: contribute after-tax dollars, grow tax-free
  var rothFV = C * (1 - tNow / 100) * factor;

  // Traditional: contribute pre-tax, tax at withdrawal
  var tradFV = C * factor * (1 - tRet / 100);

  var diff = tradFV - rothFV;
  var winner;
  if (Math.abs(diff) < 1) {
    winner = 'Roughly equal';
  } else if (diff > 0) {
    winner = 'Traditional wins by ' + money(diff);
  } else {
    winner = 'Roth wins by ' + money(-diff);
  }

  return 'Roth after-tax: ' + money(rothFV) +
         ' | Traditional after-tax: ' + money(tradFV) +
         ' | ' + winner;
};
