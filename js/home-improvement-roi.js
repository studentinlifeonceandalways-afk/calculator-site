window.calcHomeImprovementRoi = function () {
  var projectCost = num('projectCost');
  var valueAdded = num('valueAdded');
  var yearsEl = document.getElementById('years');
  var years = yearsEl && yearsEl.value !== '' ? parseFloat(yearsEl.value) : 0;

  if (projectCost <= 0) throw new Error('Project cost must be greater than 0');
  if (valueAdded < 0) throw new Error('Value added cannot be negative');
  if (isNaN(years) || years < 0) throw new Error('Years held cannot be negative');

  var netGain = valueAdded - projectCost;
  var roi = (netGain / projectCost) * 100;

  var annualizedText = 'n/a';
  if (years > 0) {
    if (valueAdded > 0) {
      var annual = Math.pow(valueAdded / projectCost, 1 / years) - 1;
      annualizedText = round(annual * 100, 2) + '%';
    } else {
      annualizedText = 'n/a (zero value added)';
    }
  }

  return 'ROI: ' + round(roi, 2) + '%' +
    ' | Net gain: ' + money(netGain) +
    ' | Annualized ROI: ' + annualizedText;
};
