window.calcWaterIntake = function () {
  var sexEl = document.getElementById('sex');
  var sex = sexEl ? sexEl.value : 'male';

  var climateEl = document.getElementById('climate');
  var climate = climateEl ? climateEl.value : 'temperate';

  var weight = num('weight');
  var exercise = num('exercise');

  if (weight <= 0) throw new Error('Body weight must be greater than 0 kg');
  if (exercise < 0) throw new Error('Exercise minutes cannot be negative');
  if (exercise > 600) throw new Error('Exercise minutes must be 600 or less');

  var mlPerKg = (sex === 'male') ? 35 : 31;
  var baselineL = (weight * mlPerKg) / 1000;

  var exerciseL = (exercise / 30) * 0.35;

  var climateMultiplier = 1.0;
  if (climate === 'hot') climateMultiplier = 1.1;
  if (climate === 'cold') climateMultiplier = 1.05;

  var total = (baselineL + exerciseL) * climateMultiplier;
  var flOz = total * 33.814;

  return 'Daily fluid target: ' + round(total, 2) + ' L (' + round(flOz, 0) + ' fl oz)' +
    ' | Baseline: ' + round(baselineL, 2) + ' L' +
    ' | Exercise allowance: ' + round(exerciseL, 2) + ' L' +
    ' | About ' + round(total / 0.25, 0) + ' × 250 ml glasses';
};
