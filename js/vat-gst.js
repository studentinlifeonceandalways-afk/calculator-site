window.calcVatGst = function () {
  var amount = num('amount');
  var rate = num('vatRate');
  var el = document.getElementById('mode');
  var mode = el ? el.value : 'add';
  if (amount < 0) throw new Error('Amount cannot be negative');
  if (rate < 0) throw new Error('VAT/GST rate cannot be negative');
  var net, tax, gross;
  if (mode === 'extract') {
    gross = amount;
    net = gross / (1 + rate / 100);
    tax = gross - net;
  } else {
    net = amount;
    tax = net * (rate / 100);
    gross = net + tax;
  }
  return 'Net amount: ' + money(net) + ' | VAT/GST: ' + money(tax) + ' | Gross amount: ' + money(gross);
};
