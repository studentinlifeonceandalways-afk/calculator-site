window.calcCac = function () {
  var spend = num('spend');
  var customers = num('newCustomers');
  if (spend < 0) throw new Error('Spend cannot be negative');
  if (customers <= 0) throw new Error('New customers must be greater than 0');
  var cac = spend / customers;
  return 'Customer acquisition cost: ' + money(cac) + ' per new customer';
};
