window.calcChurn = function () {
  var start = num('startCustomers');
  var lost = num('lostCustomers');
  if (start <= 0) throw new Error('Starting customers must be greater than 0');
  if (lost < 0) throw new Error('Lost customers cannot be negative');
  if (lost > start) throw new Error('Lost customers cannot exceed starting customers');
  var monthly = (lost / start) * 100;
  var annual = (1 - Math.pow(1 - monthly / 100, 12)) * 100;
  return 'Monthly churn: ' + round(monthly, 2) + '% | Annual churn: ' + round(annual, 2) + '%';
};
