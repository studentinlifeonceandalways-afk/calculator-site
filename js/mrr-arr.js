window.calcMrrArr = function () {
  var subs = num('subscribers');
  var arpa = num('arpa');
  var el = document.getElementById('arpaPeriod');
  var period = el ? el.value : 'monthly';
  if (subs <= 0) throw new Error('Subscribers must be greater than 0');
  if (arpa <= 0) throw new Error('Average revenue per account must be greater than 0');
  var mrr, arr;
  if (period === 'annual') {
    arr = subs * arpa;
    mrr = arr / 12;
  } else {
    mrr = subs * arpa;
    arr = mrr * 12;
  }
  return 'MRR: ' + money(mrr) + ' | ARR: ' + money(arr);
};
