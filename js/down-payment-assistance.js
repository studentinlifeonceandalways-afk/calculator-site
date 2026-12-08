window.calcDownPaymentAssistance = function () {
  var price = num('price');
  var pct = num('pct');
  var cap = num('cap');
  var targetPct = num('targetPct');

  if (price <= 0) throw new Error('Purchase price must be greater than 0');
  if (pct < 0) throw new Error('Assistance percentage cannot be negative');
  if (cap < 0) throw new Error('Program cap cannot be negative');
  if (targetPct < 0) throw new Error('Target down payment percentage cannot be negative');

  var raw = price * pct / 100;
  var assistance = cap > 0 ? Math.min(raw, cap) : raw;
  var target = price * targetPct / 100;
  var buyerContribution = Math.max(0, target - assistance);

  return 'Assistance before cap: ' + money(raw) +
    ' | Assistance after cap: ' + money(assistance) +
    ' | Target down payment: ' + money(target) +
    ' | Buyer contribution: ' + money(buyerContribution);
};
