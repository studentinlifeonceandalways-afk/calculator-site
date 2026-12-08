window.calcOneRepMax = function () {
  var weight = num('weight');
  var reps = num('reps');

  if (weight <= 0) throw new Error('Weight lifted must be greater than 0 kg');
  if (reps <= 0) throw new Error('Repetitions must be at least 1');
  if (reps > 20) throw new Error('Repetitions must be 20 or less — the estimate is unreliable above that');

  if (reps === 1) {
    return 'That set is already a 1RM: ' + round(weight, 1) + ' kg. ' +
      'For reference, 80% of 1RM is ' + round(weight * 0.8, 1) + ' kg.';
  }

  var epley = weight * (1 + reps / 30);
  var brzycki = weight * 36 / (37 - reps);
  var average = (epley + brzycki) / 2;

  var note = '';
  if (reps > 12) {
    note = ' (warning: estimates above 12 reps carry large error)';
  }

  return 'Epley 1RM: ' + round(epley, 1) + ' kg' +
    ' | Brzycki 1RM: ' + round(brzycki, 1) + ' kg' +
    ' | Average 1RM: ' + round(average, 1) + ' kg' +
    ' | 80% working weight: ' + round(average * 0.8, 1) + ' kg' +
    ' | 90% working weight: ' + round(average * 0.9, 1) + ' kg' + note;
};
