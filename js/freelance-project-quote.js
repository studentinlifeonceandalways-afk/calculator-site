window.calcFreelanceProjectQuote = function () {
  var hours = num('hours');
  var rate = num('hourlyRate');
  var materials = num('materials');
  var contingency = num('contingency');
  var taxRate = num('taxRate');
  if (hours <= 0) throw new Error('Hours must be greater than 0');
  if (rate <= 0) throw new Error('Hourly rate must be greater than 0');
  if (materials < 0) throw new Error('Materials cannot be negative');
  if (contingency < 0) throw new Error('Contingency cannot be negative');
  if (taxRate < 0) throw new Error('Tax rate cannot be negative');
  var labor = hours * rate;
  var subtotal = labor + materials;
  var contingencyAmt = subtotal * (contingency / 100);
  var preTax = subtotal + contingencyAmt;
  var tax = preTax * (taxRate / 100);
  var total = preTax + tax;
  return 'Labor: ' + money(labor) + ' | Contingency: ' + money(contingencyAmt) + ' | Tax: ' + money(tax) + ' | Quote total: ' + money(total);
};
