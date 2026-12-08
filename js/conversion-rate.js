window.calcConversionRate = function () {
  var conversions = num('conversions');
  var visitors = num('visitors');
  if (conversions < 0) throw new Error('Conversions cannot be negative');
  if (visitors <= 0) throw new Error('Visitors must be greater than 0');
  if (conversions > visitors) throw new Error('Conversions cannot exceed visitors');
  var rate = (conversions / visitors) * 100;
  var uplift10 = visitors * (rate * 1.10 / 100);
  var uplift25 = visitors * (rate * 1.25 / 100);
  var uplift50 = visitors * (rate * 1.50 / 100);
  return 'Conversion rate: ' + round(rate, 2) + '% | At +10% relative: ' + Math.round(uplift10) + ' conversions | At +25%: ' + Math.round(uplift25) + ' | At +50%: ' + Math.round(uplift50);
};
