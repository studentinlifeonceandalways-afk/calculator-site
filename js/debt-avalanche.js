window.calcDebtAvalanche = function () {
  var ids = [['bal1','apr1','min1'], ['bal2','apr2','min2'], ['bal3','apr3','min3']];
  var debts = [];
  for (var i = 0; i < ids.length; i++) {
    var b = num(ids[i][0]);
    var a = num(ids[i][1]);
    var m = num(ids[i][2]);
    if (b > 0) {
      if (a < 0) throw new Error('APR cannot be negative');
      if (m <= 0) throw new Error('Minimum payment must be greater than 0 for each debt');
      debts.push({ balance: b, apr: a, min: m, label: 'Debt ' + (i + 1), cleared: false });
    }
  }
  if (debts.length === 0) throw new Error('Enter at least one debt with a balance');
  var extra = num('extra');
  if (extra < 0) throw new Error('Extra payment cannot be negative');

  // Avalanche: highest APR first
  debts.sort(function (x, y) { return y.apr - x.apr; });

  var totalInterest = 0;
  var months = 0;
  var orderList = [];
  var safety = 1200;

  while (debts.some(function (d) { return d.balance > 0.01; }) && months < safety) {
    months++;
    var pool = extra;

    for (var j = 0; j < debts.length; j++) {
      var d = debts[j];
      if (d.balance <= 0) { pool += d.min; continue; }
      var interest = d.balance * (d.apr / 100 / 12);
      totalInterest += interest;
      d.balance += interest;
      var pay = Math.min(d.min, d.balance);
      d.balance -= pay;
      if (d.balance <= 0.01) d.balance = 0;
    }

    if (pool > 0) {
      for (var k = 0; k < debts.length; k++) {
        if (debts[k].balance > 0) {
          var p = Math.min(pool, debts[k].balance);
          debts[k].balance -= p;
          pool -= p;
          if (debts[k].balance <= 0.01) debts[k].balance = 0;
          if (pool <= 0) break;
        }
      }
    }

    for (var c = 0; c < debts.length; c++) {
      if (!debts[c].cleared && debts[c].balance <= 0.01) {
        debts[c].cleared = true;
        orderList.push(debts[c].label);
      }
    }
  }

  if (months >= safety) {
    throw new Error('Debts do not pay off within 100 years — increase payments');
  }

  return 'Payoff order: ' + orderList.join(' → ') +
         ' | Months: ' + months +
         ' | Total interest: ' + money(totalInterest);
};
