window.calcSecurityDeposit = function () {
  var rent = num('rent');
  var deposit = num('deposit');
  var deductions = num('deductions');
  var maxMonths = num('maxMonths');

  if (rent <= 0) throw new Error('Monthly rent must be greater than 0');
  if (deposit < 0) throw new Error('Security deposit cannot be negative');
  if (deductions < 0) throw new Error('Deductions cannot be negative');
  if (deductions > deposit) throw new Error('Deductions cannot exceed the security deposit');
  if (maxMonths < 0) throw new Error('Maximum months cannot be negative');

  var refundable = deposit - deductions;
  var months = deposit / rent;
  var maxAllowed = maxMonths > 0 ? rent * maxMonths : null;

  var out = 'Deposit in months of rent: ' + round(months, 2) +
    ' | Refundable balance: ' + money(refundable);

  if (maxAllowed !== null) {
    out += ' | Maximum allowed deposit: ' + money(maxAllowed);
    out += months > maxMonths
      ? ' | Deposit exceeds the stated maximum'
      : ' | Deposit is within the stated maximum';
  }

  return out;
};
