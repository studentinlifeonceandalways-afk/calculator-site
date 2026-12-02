window.calcCurrencyConverter = function () {
  var amount = num('amount');
  var rate = num('rate');

  if (amount <= 0) throw new Error('Amount must be greater than 0');
  if (rate <= 0) throw new Error('Exchange rate must be greater than 0');

  var fromEl = document.getElementById('fromCur');
  var toEl = document.getElementById('toCur');
  var fromCur = fromEl && fromEl.value ? fromEl.value.trim().toUpperCase() : 'SOURCE';
  var toCur = toEl && toEl.value ? toEl.value.trim().toUpperCase() : 'TARGET';

  var converted = amount * rate;

  return amount + ' ' + fromCur + ' = ' + round(converted, 2) + ' ' + toCur +
         ' (rate ' + rate + ')';
};
