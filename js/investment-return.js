window.calcInvestmentReturn = function () {
  var initial = num('initialValue');
  var finalVal = num('finalValue');
  var years = num('years');

  if (initial <= 0) throw new Error('Initial investment must be greater than 0');
  if (finalVal <= 0) throw new Error('Final value must be greater than 0');
  if (years <= 0) throw new Error('Holding period must be greater than 0');

  var totalReturn = (finalVal - initial) / initial * 100;
  var cagr = (Math.pow(finalVal / initial, 1 / years) - 1) * 100;
  var gain = finalVal - initial;

  return 'Total return: ' + round(totalReturn, 2) + '%' +
         ' | CAGR: ' + round(cagr, 2) + '%' +
         ' | Gain: ' + money(gain);
};
