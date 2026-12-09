window.calcFinalGradeNeeded = function () {
  var current = num('current');
  var weight = num('weight');
  var target = num('target');

  if (weight <= 0 || weight > 100) throw new Error('Final exam weight must be greater than 0 and at most 100');
  if (current < 0 || current > 100) throw new Error('Current grade must be between 0 and 100');
  if (target < 0 || target > 100) throw new Error('Target course grade must be between 0 and 100');

  var w = weight / 100;
  var needed = (target - current * (1 - w)) / w;
  var maxPossible = current * (1 - w) + 100 * w;

  var out = 'Score needed on the final: ' + round(needed, 2) + '%';

  if (needed > 100) {
    out += ' — UNREACHABLE (even a 100% final only yields ' + round(maxPossible, 2) + '%)';
  } else if (needed <= 0) {
    out += ' — target already secured (a 0% final would still meet it)';
  }

  out += ' | Maximum possible course grade: ' + round(maxPossible, 2) + '%';
  return out;
};
