window.calcTriangle = function () {
  var a = num('sideA');
  var b = num('sideB');
  var c = num('sideC');

  if (a <= 0 || b <= 0 || c <= 0) throw new Error('All three sides must be greater than 0');

  if (a + b <= c || a + c <= b || b + c <= a) {
    throw new Error('These side lengths cannot form a triangle — the triangle inequality fails');
  }

  var s = (a + b + c) / 2;
  var area = Math.sqrt(s * (s - a) * (s - b) * (s - c));
  var perimeter = a + b + c;

  var rad2deg = 180 / Math.PI;
  var A = Math.acos((b * b + c * c - a * a) / (2 * b * c)) * rad2deg;
  var B = Math.acos((a * a + c * c - b * b) / (2 * a * c)) * rad2deg;
  var C = 180 - A - B;

  return 'Area: ' + round(area, 6) +
    ' | Perimeter: ' + round(perimeter, 6) +
    ' | Angles: A = ' + round(A, 4) + '°, B = ' + round(B, 4) + '°, C = ' + round(C, 4) + '°';
};
