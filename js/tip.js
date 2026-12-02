window.calcTip = function () {
  var bill = num('bill');
  var tipPct = num('tipPct');
  var people = num('people');

  if (bill <= 0) throw new Error('Bill must be greater than 0');
  if (tipPct < 0) throw new Error('Tip percentage cannot be negative');
  if (people <= 0) throw new Error('Number of people must be greater than 0');

  var tip = bill * tipPct / 100;
  var total = bill + tip;
  var perPerson = total / people;

  return 'Tip: ' + money(tip) +
         ' | Total: ' + money(total) +
         ' | Per person: ' + money(perPerson);
};
