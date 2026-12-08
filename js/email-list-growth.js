window.calcEmailListGrowth = function () {
  var start = num('startSubscribers');
  var rate = num('monthlyGrowthRate');
  var months = num('months');
  if (start <= 0) throw new Error('Starting subscribers must be greater than 0');
  if (rate < 0) throw new Error('Growth rate cannot be negative');
  if (months <= 0) throw new Error('Months must be greater than 0');
  var factor = Math.pow(1 + rate / 100, months);
  var projected = start * factor;
  var added = projected - start;
  return 'Projected subscribers after ' + months + ' months: ' + Math.round(projected) + ' | New subscribers added: ' + Math.round(added);
};
