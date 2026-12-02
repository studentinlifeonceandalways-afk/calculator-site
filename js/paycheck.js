window.calcPaycheck = function () {
  var salary = num('salary');
  var fed = num('federal');
  var state = num('state');
  var fica = num('fica');
  var pretax = num('pretax');

  var freqEl = document.getElementById('frequency');
  var freq = freqEl ? parseFloat(freqEl.value) : 26;
  if (!freq || freq <= 0) freq = 26;

  if (salary <= 0) throw new Error('Salary must be greater than 0');
  if (fed < 0 || state < 0 || fica < 0) throw new Error('Tax rates cannot be negative');
  if (pretax < 0) throw new Error('Pre-tax deductions cannot be negative');
  if (pretax >= salary) throw new Error('Pre-tax deductions cannot exceed salary');

  var taxable = salary - pretax;
  var totalRate = (fed + state + fica) / 100;
  var deductions = taxable * totalRate;
  var annualNet = salary - pretax - deductions;

  var grossPer = salary / freq;
  var netPer = annualNet / freq;
  var dedPer = grossPer - netPer;

  return 'Gross per paycheck: ' + money(grossPer) +
         ' | Deductions per paycheck: ' + money(dedPer) +
         ' | Net per paycheck: ' + money(netPer) +
         ' | Annual net: ' + money(annualNet);
};
