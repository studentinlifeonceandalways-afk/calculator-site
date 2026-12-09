window.calcQuadratic = function () {
  var a = num('qa');
  var b = num('qb');
  var c = num('qc');

  if (a === 0) {
    throw new Error('a must not be 0 — with a = 0 this is a linear equation (bx + c = 0), not a quadratic');
  }

  var disc = b * b - 4 * a * c;
  var vertexX = -b / (2 * a);
  var vertexY = a * vertexX * vertexX + b * vertexX + c;

  var head = 'Discriminant: ' + round(disc, 6) +
    ' | Vertex: (' + round(vertexX, 6) + ', ' + round(vertexY, 6) + ')';

  if (disc > 0) {
    var r1 = (-b + Math.sqrt(disc)) / (2 * a);
    var r2 = (-b - Math.sqrt(disc)) / (2 * a);
    return head + ' | Two real roots: x₁ = ' + round(r1, 6) + ', x₂ = ' + round(r2, 6);
  }

  if (disc === 0) {
    var r = -b / (2 * a);
    return head + ' | One repeated real root: x = ' + round(r, 6);
  }

  var realPart = -b / (2 * a);
  var imagPart = Math.sqrt(-disc) / (2 * a);
  var ip = Math.abs(imagPart);
  return head + ' | Two complex roots: x₁ = ' + round(realPart, 6) + ' + ' + round(ip, 6) +
    'i, x₂ = ' + round(realPart, 6) + ' − ' + round(ip, 6) + 'i';
};
