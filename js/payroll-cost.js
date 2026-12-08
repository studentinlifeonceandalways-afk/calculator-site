window.calcPayrollCost = function () {
  var gross = num('grossSalary');
  var taxRate = num('employerTaxRate');
  var benefits = num('benefits');
  var headcount = num('headcount');
  if (gross <= 0) throw new Error('Gross salary must be greater than 0');
  if (taxRate < 0) throw new Error('Employer tax rate cannot be negative');
  if (benefits < 0) throw new Error('Benefits cannot be negative');
  if (headcount <= 0) throw new Error('Headcount must be greater than 0');
  var employerTax = gross * (taxRate / 100);
  var costPerEmployee = gross + employerTax + benefits;
  var total = costPerEmployee * headcount;
  return 'Employer tax per employee: ' + money(employerTax) + ' | Cost per employee: ' + money(costPerEmployee) + ' | Total annual payroll cost: ' + money(total);
};
