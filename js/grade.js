window.calcGrade = function () {
  function letterFor(p) {
    if (p >= 90) return 'A';
    if (p >= 80) return 'B';
    if (p >= 70) return 'C';
    if (p >= 60) return 'D';
    return 'F';
  }

  var earned = num('earned');
  var possible = num('possible');

  if (possible <= 0) throw new Error('Points possible must be greater than 0');
  if (earned < 0) throw new Error('Points earned cannot be negative');
  if (earned > possible) throw new Error('Points earned cannot exceed points possible');

  var pct = (earned / possible) * 100;

  return 'Percentage: ' + round(pct, 2) + '%' +
    ' | Letter grade (typical US band): ' + letterFor(pct) +
    ' | Raw score: ' + earned + ' / ' + possible;
};
