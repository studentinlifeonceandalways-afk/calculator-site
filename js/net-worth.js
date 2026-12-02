window.calcNetWorth = function () {
  var cash = num('cash');
  var inv = num('investments');
  var ret = num('retirement');
  var re = num('realEstate');
  var veh = num('vehicles');
  var mort = num('mortgage');
  var auto = num('autoLoans');
  var stud = num('studentLoans');
  var cc = num('creditCards');
  var other = num('otherDebts');

  var assets = cash + inv + ret + re + veh;
  var liabilities = mort + auto + stud + cc + other;
  var nw = assets - liabilities;

  return 'Assets: ' + money(assets) +
         ' | Liabilities: ' + money(liabilities) +
         ' | Net worth: ' + money(nw);
};
