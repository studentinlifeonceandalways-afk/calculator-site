window.calcLandlordCashFlow = function () {
  var rent = num('rent');
  var vacancy = num('vacancy');
  var opex = num('opex');
  var mortgage = num('mortgage');

  if (rent <= 0) throw new Error('Monthly rent must be greater than 0');
  if (vacancy < 0 || vacancy > 100) throw new Error('Vacancy must be between 0 and 100');
  if (opex < 0) throw new Error('Operating expenses cannot be negative');
  if (mortgage < 0) throw new Error('Mortgage payment cannot be negative');

  var grossAnnual = rent * 12;
  var effective = grossAnnual * (1 - vacancy / 100);
  var annualOpex = opex * 12;
  var noi = effective - annualOpex;
  var annualCashFlow = noi - (mortgage * 12);
  var monthlyCashFlow = annualCashFlow / 12;

  return 'Effective annual rent: ' + money(effective) +
    ' | NOI: ' + money(noi) +
    ' | Annual cash flow: ' + money(annualCashFlow) +
    ' | Monthly cash flow: ' + money(monthlyCashFlow);
};
