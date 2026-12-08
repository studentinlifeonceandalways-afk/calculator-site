window.calcInsulation = function () {
  var area = num('area');
  var targetR = num('targetR');
  var rPerInch = num('rPerInch');
  var bagCoverage = num('bagCoverage');
  var wasteEl = document.getElementById('waste');
  var waste = wasteEl && wasteEl.value !== '' ? parseFloat(wasteEl.value) : 5;
  var costPerBag = num('costPerBag');

  if (area <= 0) throw new Error('Area must be greater than 0');
  if (targetR <= 0) throw new Error('Target R-value must be greater than 0');
  if (rPerInch <= 0) throw new Error('R-value per inch must be greater than 0');
  if (bagCoverage <= 0) throw new Error('Bag coverage must be greater than 0');
  if (isNaN(waste) || waste < 0) throw new Error('Waste percentage cannot be negative');
  if (costPerBag < 0) throw new Error('Cost per bag cannot be negative');

  var depth = targetR / rPerInch;
  var bags = Math.ceil((area * (1 + waste / 100)) / bagCoverage);
  var cost = bags * costPerBag;

  return 'Required depth: ' + round(depth, 2) + ' in | Bags needed: ' + bags +
    ' | Estimated cost: ' + money(cost);
};
