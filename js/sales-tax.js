window.calcSalesTax = function () {
  var amount = num('amount');
  var rate = num('rate');
  var modeEl = document.getElementById('mode');
  var mode = modeEl ? modeEl.value : 'add';

  if (amount <= 0) throw new Error('Amount must be greater than 0');
  if (rate < 0) throw new Error('Tax rate cannot be negative');

  if (mode === 'extract') {
    var preTax = amount / (1 + rate / 100);
    var taxE = amount - preTax;
    return 'Pre-tax: ' + money(preTax) + ' | Tax: ' + money(taxE) + ' | Total: ' + money(amount);
  }

  var tax = amount * rate / 100;
  var total = amount + tax;
  return 'Tax: ' + money(tax) + ' | Total: ' + money(total);
};
