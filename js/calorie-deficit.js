window.calcCalorieDeficit = function () {
  var sexEl = document.getElementById('sex');
  var sex = sexEl ? sexEl.value : 'male';

  var actEl = document.getElementById('activity');
  var activity = actEl ? parseFloat(actEl.value) : 1.2;

  var goalEl = document.getElementById('goal');
  var goal = goalEl ? goalEl.value : 'lose';

  var age = num('age');
  var height = num('height');
  var weight = num('weight');
  var rate = num('rate');

  if (age <= 0 || age > 120) throw new Error('Age must be between 1 and 120 years');
  if (height <= 0) throw new Error('Height must be greater than 0 cm');
  if (weight <= 0) throw new Error('Weight must be greater than 0 kg');
  if (rate <= 0) throw new Error('Target rate must be greater than 0 kg per week');
  if (rate > 1) throw new Error('Target rate must be 1 kg per week or less');

  var offset = (sex === 'male') ? 5 : -161;
  var bmr = 10 * weight + 6.25 * height - 5 * age + offset;
  var maintenance = bmr * activity;

  var dailyChange = (rate * 7700) / 7;
  var target = (goal === 'lose') ? maintenance - dailyChange : maintenance + dailyChange;

  var floor = (sex === 'female') ? 1200 : 1500;
  if (target < floor) {
    throw new Error('That target (' + round(target, 0) + ' kcal/day) falls below the ' + floor +
      ' kcal/day safety floor. Choose a slower rate of change.');
  }

  return 'Maintenance: ' + round(maintenance, 0) + ' kcal/day' +
    ' | Daily target: ' + round(target, 0) + ' kcal/day' +
    ' | Daily ' + (goal === 'lose' ? 'deficit' : 'surplus') + ': ' + round(dailyChange, 0) + ' kcal' +
    ' | Weekly change: ' + round(rate, 2) + ' kg';
};
