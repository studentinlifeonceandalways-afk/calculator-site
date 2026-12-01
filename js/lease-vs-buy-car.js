window.calcLeaseVsBuyCar = function () {
  var price = num('carPrice');
  var leasePay = num('leasePayment');
  var leaseDown = num('leaseDueAtSigning');
  var rate = num('loanRate');
  var termYears = num('loanTermYears');
  var buyDown = num('buyDownPayment');
  var compareYears = num('compareYears');
  var resale = num('resaleValue');

  if (price <= 0) throw new Error('Car price must be greater than 0');
  if (leasePay < 0) throw new Error('Lease payment cannot be negative');
  if (leaseDown < 0) throw new Error('Lease due at signing cannot be negative');
  if (rate <= 0) throw new Error('Loan rate must be greater than 0');
  if (termYears <= 0) throw new Error('Loan term must be greater than 0');
  if (buyDown < 0) throw new Error('Down payment cannot be negative');
  if (compareYears <= 0) throw new Error('Comparison period must be greater than 0');
  if (resale < 0) throw new Error('Resale value cannot be negative');

  var compareMonths = compareYears * 12;

  // Lease total
  var leaseTotal = leaseDown + leasePay * compareMonths;

  // Buy loan amortization
  var principal = price - buyDown;
  if (principal <= 0) throw new Error('Down payment must be less than car price');
  var r = rate / 100 / 12;
  var n = termYears * 12;
  var monthly = principal * r / (1 - Math.pow(1 + r, -n));

  // Amount paid on loan during comparison period
  var monthsPaid = Math.min(compareMonths, n);
  var paidDuring = monthly * monthsPaid;

  // Remaining balance at comparison end
  var remaining;
  if (monthsPaid >= n) {
    remaining = 0;
  } else {
    // Balance after k payments: P(1+r)^k - M*((1+r)^k - 1)/r
    var k = monthsPaid;
    remaining = principal * Math.pow(1 + r, k) - monthly * (Math.pow(1 + r, k) - 1) / r;
    if (remaining < 0) remaining = 0;
  }

  // If loan still open at comparison end, assume paid off via sale of car:
  // Net cost = down + paid during + remaining balance - resale
  var buyTotal = buyDown + paidDuring + remaining - resale;
  if (buyTotal < 0) buyTotal = 0; // guard

  var diff = leaseTotal - buyTotal;
  var verdict;
  if (Math.abs(diff) < 1) {
    verdict = 'About even';
  } else if (diff > 0) {
    verdict = 'Buying cheaper by ' + money(diff);
  } else {
    verdict = 'Leasing cheaper by ' + money(-diff);
  }

  return 'Lease total: ' + money(leaseTotal) +
         ' | Buy net cost: ' + money(buyTotal) +
         ' | ' + verdict;
};
