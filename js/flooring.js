window.calcFlooring = function () {
  var len = num('length');
  var wid = num('width');
  var wasteEl = document.getElementById('waste');
  var waste = wasteEl && wasteEl.value !== '' ? parseFloat(wasteEl.value) : 10;
  var coverage = num('coverage');
  var costPerBox = num('costPerBox');

  if (len <= 0 || wid <= 0) throw new Error('Room length and width must be greater than 0');
  if (isNaN(waste) || waste < 0) throw new Error('Waste percentage must be 0 or greater');
  if (coverage <= 0) throw new Error('Coverage per box must be greater than 0');
  if (costPerBox < 0) throw new Error('Cost per box cannot be negative');

  var area = len * wid;
  var areaWithWaste = area * (1 + waste / 100);
  var boxes = Math.ceil(areaWithWaste / coverage);
  var cost = boxes * costPerBox;

  return 'Floor area: ' + round(area, 2) + ' sq ft | With waste: ' + round(areaWithWaste, 2) +
    ' sq ft | Boxes needed: ' + boxes + ' | Estimated cost: ' + money(cost);
};
