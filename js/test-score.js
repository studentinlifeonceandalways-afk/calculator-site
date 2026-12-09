window.calcTestScore = function () {
  function letterFor(p) {
    if (p >= 90) return 'A';
    if (p >= 80) return 'B';
    if (p >= 70) return 'C';
    if (p >= 60) return 'D';
    return 'F';
  }

  var correct = num('correct');
  var total = num('total');

  var penaltyEl = document.getElementById('penalty');
  var penaltyRaw = penaltyEl ? String(penaltyEl.value).trim() : '';
  var penalty = (penaltyRaw === '') ? 0 : parseFloat(penaltyRaw);

  if (isNaN(penalty) || penalty < 0) throw new Error('Penalty must be a non-negative number');
  if (total <= 0) throw new Error('Total questions must be greater than 0');
  if (correct < 0) throw new Error('Correct answers cannot be negative');
  if (correct > total) throw new Error('Correct answers cannot exceed total questions');

  var wrong = total - correct;
  var rawScore = correct - wrong * penalty;
  var pct = (rawScore / total) * 100;

  return 'Correct: ' + correct +
    ' | Wrong: ' + wrong +
    ' | Raw score: ' + round(rawScore, 3) + ' / ' + total +
    ' | Percentage: ' + round(pct, 2) + '%' +
    ' | Letter grade (typical US band): ' + letterFor(pct);
};
