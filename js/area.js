window.calcArea = function () {
  var shapeEl = document.getElementById('shape');
  var shape = shapeEl ? shapeEl.value : 'rectangle';

  if (shape === 'rectangle') {
    var l = num('rectLength');
    var w = num('rectWidth');
    if (l <= 0 || w <= 0) throw new Error('Rectangle length and width must be greater than 0');
    return 'Rectangle area: ' + round(l * w, 6) + ' square units (length × width)';
  }

  if (shape === 'triangle') {
    var base = num('triBase');
    var h = num('triHeight');
    if (base <= 0 || h <= 0) throw new Error('Triangle base and height must be greater than 0');
    return 'Triangle area: ' + round(0.5 * base * h, 6) + ' square units (½ × base × height)';
  }

  if (shape === 'circle') {
    var r = num('circleRadius');
    if (r <= 0) throw new Error('Circle radius must be greater than 0');
    return 'Circle area: ' + round(Math.PI * r * r, 6) + ' square units (π × r²)';
  }

  if (shape === 'trapezoid') {
    var a = num('trapA');
    var b = num('trapB');
    var th = num('trapHeight');
    if (a <= 0 || b <= 0 || th <= 0) throw new Error('Trapezoid sides and height must be greater than 0');
    return 'Trapezoid area: ' + round(0.5 * (a + b) * th, 6) + ' square units (½ × (a + b) × height)';
  }

  throw new Error('Unknown shape selected');
};
