window.calcAgencyHourlyRate = function () {
  var targetRevenue = num('targetRevenue');
  var billableHours = num('billableHours');
  var overhead = num('overhead');
  var margin = num('profitMargin');
  if (targetRevenue <= 0) throw new Error('Target revenue must be greater than 0');
  if (billableHours <= 0) throw new Error('Billable hours must be greater than 0');
  if (overhead < 0) throw new Error('Overhead cannot be negative');
  if (margin < 0 || margin >= 100) throw new Error('Profit margin must be between 0 and 100');
  var baseRate = targetRevenue / billableHours;
  var overheadPerHour = overhead / billableHours;
  var profitPerHour = baseRate - overheadPerHour;
  var actualMargin = baseRate > 0 ? (profitPerHour / baseRate) * 100 : 0;
  var rateForTargetMargin = margin < 100 ? overheadPerHour / (1 - margin / 100) : 0;
  return 'Base hourly rate: ' + money(baseRate) + ' | Overhead per hour: ' + money(overheadPerHour) + ' | Actual margin: ' + round(actualMargin, 2) + '% | Rate needed for ' + round(margin, 1) + '% margin: ' + money(rateForTargetMargin);
};
