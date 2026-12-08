window.calcAsphalt = function () {
  var len = num('length');
  var wid = num('width');
  var thickness = num('thickness');
  var density = num('density');
  var wasteEl = document.getElementById('waste');
  var waste = wasteEl && wasteEl.value !== '' ? parseFloat(wasteEl.value) : 5;
  var costPerTon = num('costPerTon');

  if (len <= 0 || wid <= 0) throw new Error('Length and width must be greater than 0');
  if (thickness <= 0) throw new Error('Thickness must be greater than 0');
  if (density <= 0) throw new Error('Density must be greater than 0');
  if (isNaN(waste) || waste < 0) throw new Error('Waste percentage cannot be negative');
  if (costPerTon < 0) throw new Error('Cost per ton cannot be negative');

  var cuFt = len * wid * (thickness / 12);
  var cuYd = cuFt / 27;
  var tons = cuYd * density;
  var tonsWithWaste = tons * (1 + waste / 100);
  var cost = tonsWithWaste * costPerTon;

  return 'Volume: ' + round(cuYd, 2) + ' cubic yards | Weight: ' + round(tons, 2) +
    ' tons | With waste: ' + round(tonsWithWaste, 2) + ' tons | Estimated cost: ' + money(cost);
};
