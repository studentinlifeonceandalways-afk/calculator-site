window.calcMacro = function () {
  var splitEl = document.getElementById('split');
  var split = splitEl ? splitEl.value : 'balanced';

  var calories = num('calories');
  if (calories < 500) throw new Error('Daily calories must be at least 500 kcal');
  if (calories > 8000) throw new Error('Daily calories must be 8,000 kcal or less');

  var splits = {
    balanced:    { p: 0.30, c: 0.40, f: 0.30 },
    highprotein: { p: 0.40, c: 0.30, f: 0.30 },
    lowcarb:     { p: 0.25, c: 0.40, f: 0.35 },
    endurance:   { p: 0.25, c: 0.55, f: 0.20 },
    keto:        { p: 0.25, c: 0.05, f: 0.70 }
  };

  var s = splits[split] || splits.balanced;

  var proteinG = (calories * s.p) / 4;
  var carbG = (calories * s.c) / 4;
  var fatG = (calories * s.f) / 9;

  return 'Protein: ' + round(proteinG, 0) + ' g (' + round(calories * s.p, 0) + ' kcal)' +
    ' | Carbs: ' + round(carbG, 0) + ' g (' + round(calories * s.c, 0) + ' kcal)' +
    ' | Fat: ' + round(fatG, 0) + ' g (' + round(calories * s.f, 0) + ' kcal)';
};
