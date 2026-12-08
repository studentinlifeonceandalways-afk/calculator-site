window.calcDrywall = function () {
  var area = num('area');
  var sheetSizeEl = document.getElementById('sheetSize');
  var sheetSize = sheetSizeEl && sheetSizeEl.value !== '' ? parseFloat(sheetSizeEl.value) : 32;
  var wasteEl = document.getElementById('waste');
  var waste = wasteEl && wasteEl.value !== '' ? parseFloat(wasteEl.value) : 10;
  var costPerSheet = num('costPerSheet');

  if (area <= 0) throw new Error('Wall area must be greater than 0');
  if (sheetSize <= 0) throw new Error('Sheet size must be greater than 0');
  if (isNaN(waste) || waste < 0) throw new Error('Waste percentage cannot be negative');
  if (costPerSheet < 0) throw new Error('Cost per sheet cannot be negative');

  var sheets = Math.ceil(area / sheetSize);
  var sheetsWithWaste = Math.ceil(sheets * (1 + waste / 100));
  var cost = sheetsWithWaste * costPerSheet;

  return 'Sheets: ' + sheets + ' | Sheets with waste: ' + sheetsWithWaste +
    ' | Estimated cost: ' + money(cost);
};
