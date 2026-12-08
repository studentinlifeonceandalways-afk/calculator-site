window.calcProteinIntake = function () {
  var actEl = document.getElementById('activity');
  var base = actEl ? parseFloat(actEl.value) : 1.0;

  var goalEl = document.getElementById('goal');
  var goal = goalEl ? goalEl.value : 'maintain';

  var weight = num('weight');
  if (weight <= 0) throw new Error('Body weight must be greater than 0 kg');
  if (weight > 400) throw new Error('Body weight must be 400 kg or less');

  var multiplier = 1.0;
  if (goal === 'lose') multiplier = 1.15;
  if (goal === 'gain') multiplier = 1.05;

  var rate = base * multiplier;
  var target = weight * rate;
  var low = target * 0.9;
  var high = target * 1.1;

  return 'Daily protein target: ' + round(target, 0) + ' g (' + round(rate, 2) + ' g/kg)' +
    ' | Practical range: ' + round(low, 0) + '–' + round(high, 0) + ' g/day' +
    ' | Per meal (4 meals): ' + round(target / 4, 0) + ' g';
};
