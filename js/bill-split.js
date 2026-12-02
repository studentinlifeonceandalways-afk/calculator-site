window.calcBillSplit = function () {
  var total = num('total');
  var people = num('people');
  var extra = num('extra');

  if (total <= 0) throw new Error('Bill total must be greater than 0');
  if (people <= 0) throw new Error('Number of people must be greater than 0');
  if (extra < 0) throw new Error('Extra percentage cannot be negative');

  var adjusted = total * (1 + extra / 100);
  var perPerson = adjusted / people;
  var rounded = Math.ceil(perPerson);

  return 'Adjusted total: ' + money(adjusted) +
         ' | Per person: ' + money(perPerson) +
         ' | Rounded up: ' + money(rounded);
};
