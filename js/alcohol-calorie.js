window.calcAlcoholCalorie = function () {
  var sexEl = document.getElementById('sex');
  var sex = sexEl ? sexEl.value : 'male';

  var typeEl = document.getElementById('drinkType');
  var drinkType = typeEl ? typeEl.value : 'beer';

  var volume = num('volume');
  if (volume <= 0) throw new Error('Volume must be greater than 0 ml');
  if (volume > 5000) throw new Error('Volume must be 5,000 ml or less');

  var presets = {
    beer: 5.0,
    cider: 4.5,
    wine: 12.0,
    spirits: 40.0
  };

  var abvEl = document.getElementById('abv');
  var abvRaw = (abvEl && abvEl.value !== '') ? parseFloat(abvEl.value) : NaN;
  var abv;

  if (!isNaN(abvRaw)) {
    abv = abvRaw;
  } else if (drinkType === 'custom') {
    throw new Error('Enter an ABV percentage for a custom drink');
  } else {
    abv = presets[drinkType] || 5.0;
  }

  if (abv <= 0) throw new Error('ABV must be greater than 0%');
  if (abv > 95) throw new Error('ABV must be 95% or less');

  var ethanolGrams = volume * (abv / 100) * 0.789;
  var calories = ethanolGrams * 7;
  var standardDrinks = ethanolGrams / 14;

  var limit = (sex === 'female') ? 1 : 2;
  var weeklyLimit = limit * 7;

  return 'Ethanol: ' + round(ethanolGrams, 1) + ' g' +
    ' | Calories: ' + round(calories, 0) + ' kcal' +
    ' | US standard drinks: ' + round(standardDrinks, 2) +
    ' | NIAAA moderate limit for reference: ' + limit + '/day, ' + weeklyLimit + '/week';
};
