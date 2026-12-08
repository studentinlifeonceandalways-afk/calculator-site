window.calcHeartRateZone = function () {
  var formulaEl = document.getElementById('formula');
  var formula = formulaEl ? formulaEl.value : 'simple';

  var age = num('age');
  if (age <= 0) throw new Error('Age must be greater than 0');
  if (age < 10 || age > 100) throw new Error('Age must be between 10 and 100 years');

  var maxHr = (formula === 'tanaka') ? (208 - 0.7 * age) : (220 - age);
  maxHr = Math.round(maxHr);

  var z = function (lo, hi) {
    return round(maxHr * lo, 0) + '–' + round(maxHr * hi, 0);
  };

  return 'Estimated max HR: ' + maxHr + ' bpm' +
    ' | Z1 (50–60%): ' + z(0.50, 0.60) + ' bpm' +
    ' | Z2 (60–70%): ' + z(0.60, 0.70) + ' bpm' +
    ' | Z3 (70–80%): ' + z(0.70, 0.80) + ' bpm' +
    ' | Z4 (80–90%): ' + z(0.80, 0.90) + ' bpm' +
    ' | Z5 (90–100%): ' + z(0.90, 1.00) + ' bpm';
};
