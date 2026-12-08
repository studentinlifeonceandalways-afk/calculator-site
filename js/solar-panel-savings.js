window.calcSolarPanelSavings = function () {
  var systemSize = num('systemSize');
  var productionPerKW = num('productionPerKW');
  var rate = num('rate');
  var offset = num('offset');
  var installedCost = num('installedCost');
  var incentive = num('incentive');
  var years = num('years');

  if (systemSize <= 0) throw new Error('System size must be greater than 0');
  if (productionPerKW <= 0) throw new Error('Production per kW must be greater than 0');
  if (rate <= 0) throw new Error('Electricity rate must be greater than 0');
  if (offset < 0 || offset > 100) throw new Error('Offset must be between 0 and 100');
  if (installedCost < 0) throw new Error('Installed cost cannot be negative');
  if (incentive < 0 || incentive > 100) throw new Error('Incentive must be between 0 and 100');
  if (years <= 0) throw new Error('Analysis period must be greater than 0');

  var annualKWh = systemSize * productionPerKW;
  var annualSavings = annualKWh * rate * (offset / 100);
  var netCost = installedCost * (1 - incentive / 100);
  var payback = annualSavings > 0 ? netCost / annualSavings : Infinity;
  var totalSavings = annualSavings * years - netCost;

  var paybackText = isFinite(payback) ? round(payback, 2) + ' years' : 'n/a (no savings)';

  return 'Annual production: ' + round(annualKWh, 0) + ' kWh' +
    ' | Annual savings: ' + money(annualSavings) +
    ' | Net cost after incentive: ' + money(netCost) +
    ' | Simple payback: ' + paybackText +
    ' | Savings over ' + years + ' years: ' + money(totalSavings);
};
