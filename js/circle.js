window.calcCircle = function () {
  var modeEl = document.getElementById('mode');
  var mode = modeEl ? modeEl.value : 'radius';

  var v = num('value');
  if (v <= 0) throw new Error('Value must be greater than 0');

  var r = (mode === 'diameter') ? v / 2 : v;
  var d = r * 2;
  var circumference = 2 * Math.PI * r;
  var area = Math.PI * r * r;

  return 'Radius: ' + round(r, 6) +
    ' | Diameter: ' + round(d, 6) +
    ' | Circumference: ' + round(circumference, 6) +
    ' | Area: ' + round(area, 6);
};
