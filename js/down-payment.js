window.calcDownPayment = function () {
  var price = num('homePrice');
  var pct = num('downPercent');
  var saved = num('currentSavings');
  var monthly = num('monthlySavings');

  if (price <= 0) throw new Error('Home price must be greater than 0');
  if (pct <= 0 || pct > 100) throw new Error('Down payment percent must be between 0 and 100');
  if (saved < 0) throw new Error('Current savings cannot be negative');
  if (monthly < 0) throw new Error('Monthly savings cannot be negative');

  var target = price * pct / 100;
  var shortfall = Math.max(0, target - saved);

  var monthsText;
  if (shortfall === 0) {
    monthsText = '0 (goal already met)';
  } else if (monthly <= 0) {
    monthsText = 'never (no monthly savings)';
  } else {
    monthsText = String(Math.ceil(shortfall / monthly));
  }

  return 'Down payment: ' + money(target) +
         ' | Still needed: ' + money(shortfall) +
         ' | Months to save: ' + monthsText;
};
