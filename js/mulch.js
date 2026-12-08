window.calcMulch = function () {
  var len = num('length');
  var wid = num('width');
  var depth = num('depth');
  var bagSize = num('bagSize');
  var wasteEl = document.getElementById('waste');
  var waste = wasteEl && wasteEl.value !== '' ? parseFloat(wasteEl.value) : 10;
  var costPerBag = num('costPerBag');

  if (len <= 0 || wid <= 0) throw new Error('Length and width must be greater than 0');
  if (depth <= 0) throw new Error('Depth must be greater than 0');
  if (bagSize <= 0) throw new Error('Bag size must be greater than 0');
  if (isNaN(waste) || waste < 0) throw new Error('Waste percentage cannot be negative');
  if (costPerBag < 0) throw new Error('Cost per bag cannot be negative');

  var cuFt = len * wid * (depth / 12);
  var cuFtWithWaste = cuFt * (1 + waste / 100);
  var cuYd = cuFtWithWaste / 27;
  var bags = Math.ceil(cuFtWithWaste / bagSize);
  var cost = bags * costPerBag;

  return 'Volume: ' + round(cuFtWithWaste, 2) + ' cubic feet (' + round(cuYd, 2) +
    ' cubic yards) | Bags needed: ' + bags + ' | Estimated cost: ' + money(cost);
};
