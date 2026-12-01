window.calcDebtSnowball = function () {
  var debts = [];
  var ids = [['bal1','apr1','min1'], ['bal2','apr2','min2'], ['bal3','apr3','min3']];
  for (var i = 0; i < ids.length; i++) {
    var b = num(ids[i][0]);
    var a = num(ids[i][1]);
    var m = num(ids[i][2]);
    if (b > 0) {
      if (a < 0) throw new Error('APR cannot be negative');
      if (m <= 0) throw new Error('Minimum payment must be greater than 0 for each debt');
      debts.push({ balance: b, apr: a, min: m, label: 'Debt ' + (i + 1) });
    }
  }
  if (debts.length === 0) throw new Error('Enter at least one debt with a balance');
  var extra = num('extra');
  if (extra < 0) throw new Error('Extra payment cannot be negative');

  // Snowball: smallest balance first
  debts.sort(function (x, y) { return x.balance - y.balance; });

  var totalInterest = 0;
  var months = 0;
  var order = [];

  var safety = 1200; // max 100 years
  while (debts.some(function (d) { return d.balance > 0.01; }) && months < safety) {
    months++;
    var pool = extra;

    // Apply minimums and interest
    for (var j = 0; j < debts.length; j++) {
      var d = debts[j];
      if (d.balance <= 0) {
        pool += d.min; // freed-up minimum rolls forward
        continue;
      }
      var monthlyRate = d.apr / 100 / 12;
      var interest = d.balance * monthlyRate;
      totalInterest += interest;
      d.balance += interest;
      var pay = Math.min(d.min, d.balance);
      d.balance -= pay;
      if (d.balance <= 0.01) {
        d.balance = 0;
      }
    }

    // Apply pool to first non-zero debt (snowball target)
    if (pool > 0) {
      for (var k = 0; k < debts.length; k++) {
        if (debts[k].balance > 0) {
          var p = Math.min(pool, debts[k].balance);
          debts[k].balance -= p;
          pool -= p;
          if (debts[k].balance <= 0.01) { debts[k].balance = 0; }
          if (pool <= 0) break;
        }
      }
    }
  }

  if (months >= safety) {
    throw new Error('Debts do not pay off within 100 years — increase payments');
  }

  // Build order (by first-cleared sequence — approximate by tracking sorted order)
  // We re-simulate quickly to capture order of payoff
  var sim = debts.map(function (d) { return { label: d.label, balance: d.balance, min: d.min, apr: d.apr, cleared: false, orderIdx: 0 }; });
  // Note: above debts already zeroed; rebuild from inputs for order capture
  var orig = [];
  for (var ii = 0; ii < ids.length; ii++) {
    var bb = num(ids[ii][0]);
    if (bb > 0) {
      orig.push({
        balance: bb,
        apr: num(ids[ii][1]),
        min: num(ids[ii][2]),
        label: 'Debt ' + (ii + 1),
        cleared: false
      });
    }
  }
  orig.sort(function (x, y) { return x.balance - y.balance; });

  var simMonths = 0;
  var orderList = [];
  while (orig.some(function (d) { return d.balance > 0.01; }) && simMonths < safety) {
    simMonths++;
    var spool = extra;
    for (var a = 0; a < orig.length; a++) {
      var od = orig[a];
      if (od.balance <= 0) { spool += od.min; continue; }
      od.balance += od.balance * od.apr / 100 / 12;
      var opay = Math.min(od.min, od.balance);
      od.balance -= opay;
      if (od.balance <= 0.01) od.balance = 0;
    }
    if (spool > 0) {
      for (var b2 = 0; b2 < orig.length; b2++) {
        if (orig[b2].balance > 0) {
          var pp = Math.min(spool, orig[b2].balance);
          orig[b2].balance -= pp;
          spool -= pp;
          if (orig[b2].balance <= 0.01) orig[b2].balance = 0;
          if (spool <= 0) break;
        }
      }
    }
    for (var c = 0; c < orig.length; c++) {
      if (!orig[c].cleared && orig[c].balance <= 0.01) {
        orig[c].cleared = true;
        orderList.push(orig[c].label);
      }
    }
  }

  return 'Payoff order: ' + orderList.join(' → ') +
         ' | Months: ' + months +
         ' | Total interest: ' + money(totalInterest);
};
