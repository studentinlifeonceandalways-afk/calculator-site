window.calcIdealWeight = function () {
  var sexEl = document.getElementById('sex');
  var sex = sexEl ? sexEl.value : 'male';

  var height = num('height');
  if (height <= 0) throw new Error('Height must be greater than 0 cm');
  if (height < 120 || height > 250) throw new Error('Height must be between 120 and 250 cm');

  var metres = height / 100;
  var inches = height / 2.54;
  var overFiveFeet = inches - 60;

  var base = (sex === 'male') ? 50 : 45.5;
  var devine = base + 2.3 * overFiveFeet;
  if (overFiveFeet < 0) devine = base;

  var bmiLow = 18.5 * metres * metres;
  var bmiHigh = 24.9 * metres * metres;

  var lb = function (kg) { return round(kg * 2.20462, 0); };

  return 'Devine ideal weight: ' + round(devine, 1) + ' kg (' + lb(devine) + ' lb)' +
    ' | Healthy BMI range: ' + round(bmiLow, 1) + '–' + round(bmiHigh, 1) + ' kg' +
    ' (' + lb(bmiLow) + '–' + lb(bmiHigh) + ' lb)';
};
