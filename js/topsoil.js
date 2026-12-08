window.calcTopsoil = function () {
  var len = num('length');
  var wid = num('width');
  var depth = num('depth');
  var density = num('density');
  var wasteEl = document.getElementById('waste');
  var waste = wasteEl && wasteEl.value !== '' ? parseFloat(wasteEl.value) : 10;
  var costPerCuYd = num('costPerCuYd');

  if (len <= 0 || wid <= 0) throw new Error('Length and width must be greater than 0');
  if (depth <= 0) throw new Error('Depth must be greater than 0');
  if (density <= 0) throw new Error('Density must be greater than 0');
  if (isNaN(waste) || waste < 0) throw new Error('Waste percentage cannot be negative');
  if (costPerCuYd < 0) throw new Error('Cost per cubic yard cannot be negative');

  var cuFt = len * wid * (depth / 12);
  var cuYd = (cuFt / 27) * (1 + waste / 100);
  var tons = cuYd * density;
  var cost = cuYd * costPerCuYd;

  return 'Volume: ' + round(cuYd, 2) + ' cubic yards | Weight: ' + round(tons, 2) +
    ' tons | Estimated cost: ' + money(cost);
};
