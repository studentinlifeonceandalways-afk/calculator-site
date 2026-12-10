window.calcServingSize = function () {
  var servingsPerContainer = num('servingsPerContainer');
  var servingSize = num('servingSize');
  var caloriesPerServing = num('caloriesPerServing');
  var proteinPerServing = num('proteinPerServing');
  var carbsPerServing = num('carbsPerServing');
  var fatPerServing = num('fatPerServing');
  var amountEaten = num('amountEaten');

  var unitEl = document.getElementById('amountUnit');
  var unit = unitEl ? unitEl.value : 'servings';

  if (servingsPerContainer <= 0) throw new Error('Servings per container must be greater than 0');
  if (servingSize <= 0) throw new Error('Serving size (g) must be greater than 0');
  if (caloriesPerServing < 0) throw new Error('Calories per serving must be 0 or greater');
  if (proteinPerServing < 0) throw new Error('Protein per serving must be 0 or greater');
  if (carbsPerServing < 0) throw new Error('Carbs per serving must be 0 or greater');
  if (fatPerServing < 0) throw new Error('Fat per serving must be 0 or greater');
  if (amountEaten <= 0) throw new Error('Amount eaten must be greater than 0');

  var servingsEaten;
  if (unit === 'servings') {
    servingsEaten = amountEaten;
  } else if (unit === 'grams') {
    servingsEaten = amountEaten / servingSize;
  } else if (unit === 'fraction') {
    if (amountEaten > 1) throw new Error('Fraction of package must be between 0 and 1');
    servingsEaten = amountEaten * servingsPerContainer;
  } else {
    throw new Error('Invalid amount unit');
  }

  var calories = caloriesPerServing * servingsEaten;
  var protein = proteinPerServing * servingsEaten;
  var carbs = carbsPerServing * servingsEaten;
  var fat = fatPerServing * servingsEaten;

  return 'Servings eaten: ' + round(servingsEaten, 2) +
    ' | Calories: ' + round(calories, 0) + ' kcal' +
    ' | Protein: ' + round(protein, 1) + ' g' +
    ' | Carbs: ' + round(carbs, 1) + ' g' +
    ' | Fat: ' + round(fat, 1) + ' g';
};
