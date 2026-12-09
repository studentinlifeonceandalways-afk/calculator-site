window.calcRatio = function () {
  var a = num('ratioA');
  var b = num('ratioB');

  if (a <= 0 || b <= 0) throw new Error('Both ratio terms must be greater than 0');

  function gcd(x, y) {
    x = Math.abs(x); y = Math.abs(y);
    while (y) { var t = y; y = x % y; x = t; }
    return x || 1;
  }

  // Scale decimal terms up to integers (max 6 steps)
  var steps = 0;
  while (steps < 6 && (Math.abs(a - Math.round(a)) > 1e-9 || Math.abs(b - Math.round(b)) > 1e-9)) {
    a *= 10; b *= 10; steps++;
  }
  var ai = Math.round(a);
  var bi = Math.round(b);
  var g = gcd(ai, bi);

  var decimal = bi === 0 ? 0 : ai / bi;
  var percentage = decimal * 100;

  return 'Simplified ratio: ' + (ai / g) + ' : ' + (bi / g) +
    ' | Decimal (A ÷ B): ' + round(decimal, 6) +
    ' | Percentage: ' + round(percentage, 4) + '%';
};
