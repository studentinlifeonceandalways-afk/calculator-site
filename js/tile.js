window.calcTile = function () {
  var len = num('length');
  var wid = num('width');
  var tileW = num('tileW');
  var tileH = num('tileH');
  var groutEl = document.getElementById('grout');
  var grout = groutEl && groutEl.value !== '' ? parseFloat(groutEl.value) : 0.125;
  var wasteEl = document.getElementById('waste');
  var waste = wasteEl && wasteEl.value !== '' ? parseFloat(wasteEl.value) : 10;
  var tilesPerBox = num('tilesPerBox');
  var costPerBox = num('costPerBox');

  if (len <= 0 || wid <= 0) throw new Error('Surface length and width must be greater than 0');
  if (tileW <= 0 || tileH <= 0) throw new Error('Tile dimensions must be greater than 0');
  if (isNaN(grout) || grout < 0) throw new Error('Grout line cannot be negative');
  if (isNaN(waste) || waste < 0) throw new Error('Waste percentage cannot be negative');
  if (tilesPerBox < 1) throw new Error('Tiles per box must be at least 1');
  if (costPerBox < 0) throw new Error('Cost per box cannot be negative');

  var area = len * wid;
  var tileAreaSqFt = ((tileW + grout) * (tileH + grout)) / 144;
  var tiles = Math.ceil(area / tileAreaSqFt);
  var tilesWithWaste = Math.ceil(tiles * (1 + waste / 100));
  var boxes = Math.ceil(tilesWithWaste / tilesPerBox);
  var cost = boxes * costPerBox;

  return 'Surface area: ' + round(area, 2) + ' sq ft | Tiles: ' + tiles +
    ' | With waste: ' + tilesWithWaste + ' | Boxes: ' + boxes +
    ' | Estimated cost: ' + money(cost);
};
