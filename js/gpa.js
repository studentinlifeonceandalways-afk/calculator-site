window.calcGpa = function () {
  var totalCredits = 0;
  var totalPoints = 0;
  var rowsUsed = 0;

  for (var i = 1; i <= 5; i++) {
    var cEl = document.getElementById('credits' + i);
    var gEl = document.getElementById('points' + i);
    var cRaw = cEl ? String(cEl.value).trim() : '';
    var gRaw = gEl ? String(gEl.value).trim() : '';

    if (cRaw === '' && gRaw === '') continue;

    if (cRaw === '' || gRaw === '') {
      throw new Error('Course ' + i + ' needs both credits and grade points (or leave the row completely blank)');
    }

    var credits = parseFloat(cRaw);
    var points = parseFloat(gRaw);

    if (isNaN(credits) || isNaN(points)) {
      throw new Error('Course ' + i + ' has a value that is not a number');
    }
    if (credits <= 0) throw new Error('Course ' + i + ' credits must be greater than 0');
    if (points < 0) throw new Error('Course ' + i + ' grade points cannot be negative');

    totalCredits += credits;
    totalPoints += credits * points;
    rowsUsed++;
  }

  if (rowsUsed === 0) throw new Error('Enter at least one course row');

  var gpa = totalPoints / totalCredits;

  return 'Courses counted: ' + rowsUsed +
    ' | Total credits: ' + round(totalCredits, 3) +
    ' | Total quality points: ' + round(totalPoints, 3) +
    ' | GPA (4.0 scale): ' + round(gpa, 3);
};
