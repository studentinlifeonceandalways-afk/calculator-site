window.calcCommission = function () {
  var sale = num('saleAmount');
  var rate = num('rate');
  var base = num('baseSalary');
  var el = document.getElementById('rateType');
  var type = el ? el.value : 'percent';
  if (sale <= 0) throw new Error('Sale amount must be greater than 0');
  if (rate < 0) throw new Error('Rate cannot be negative');
  if (base < 0) throw new Error('Base salary cannot be negative');
  var commission;
  if (type === 'flat') {
    commission = rate;
  } else {
    if (rate > 100) throw new Error('Percentage rate must be between 0 and 100');
    commission = sale * (rate / 100);
  }
  var annualized = base + commission;
  return 'Commission earned: ' + money(commission) + ' | Base salary annualized: ' + money(base) + ' | Total annual comp: ' + money(annualized);
};
