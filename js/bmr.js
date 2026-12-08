window.calcBmr = function () {
  var sexEl = document.getElementById('sex');
  var sex = sexEl ? sexEl.value : 'male';

  var age = num('age');
  var height = num('height');
  var weight = num('weight');

  if (age <= 0 || age > 120) throw new Error('Age must be between 1 and 120 years');
  if (height <= 0) throw new Error('Height must be greater than 0 cm');
  if (weight <= 0) throw new Error('Weight must be greater than 0 kg');

  var offset = (sex === 'male') ? 5 : -161;
  var bmr = 10 * weight + 6.25 * height - 5 * age + offset;

  return 'BMR: ' + round(bmr, 0) + ' kcal/day' +
    ' | Sedentary: ' + round(bmr * 1.2, 0) + ' kcal/day' +
    ' | Lightly active: ' + round(bmr * 1.375, 0) + ' kcal/day' +
    ' | Moderately active: ' + round(bmr * 1.55, 0) + ' kcal/day';
};
