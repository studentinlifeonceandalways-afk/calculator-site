window.calcClosingCosts = function () {
  var price = num('price');
  var lenderPct = num('lenderPct');
  var titlePct = num('titlePct');
  var escrowPct = num('escrowPct');
  var prepaidPct = num('prepaidPct');
  var recording = num('recording');

  if (price <= 0) throw new Error('Purchase price must be greater than 0');
  if (lenderPct < 0 || titlePct < 0 || escrowPct < 0 || prepaidPct < 0) {
    throw new Error('Percentage fees cannot be negative');
  }
  if (recording < 0) throw new Error('Recording fees cannot be negative');

  var lenderFee = price * lenderPct / 100;
  var titleFee = price * titlePct / 100;
  var escrowFee = price * escrowPct / 100;
  var prepaidFee = price * prepaidPct / 100;

  var total = lenderFee + titleFee + escrowFee + prepaidFee + recording;
  var pct = (total / price) * 100;

  return 'Lender: ' + money(lenderFee) +
    ' | Title: ' + money(titleFee) +
    ' | Escrow/attorney: ' + money(escrowFee) +
    ' | Prepaids: ' + money(prepaidFee) +
    ' | Recording: ' + money(recording) +
    ' | Total: ' + money(total) + ' (' + round(pct, 2) + '% of price)';
};
