window.calcRoofing = function () {
  var len = num('length');
  var wid = num('width');
  var pitch = num('pitch');
  var wasteEl = document.getElementById('waste');
  var waste = wasteEl && wasteEl.value !== '' ? parseFloat(wasteEl.value) : 10;
  var costPerSquare = num('costPerSquare');

  if (len <= 0 || wid <= 0) throw new Error('Footprint length and width must be greater than 0');
  if (pitch < 0) throw new Error('Roof pitch cannot be negative');
  if (isNaN(waste) || waste < 0) throw new Error('Waste percentage cannot be negative');
  if (costPerSquare < 0) throw new Error('Cost per square cannot be negative');

  var multiplier = Math.sqrt(144 + pitch * pitch) / 12;
  var footprintArea = len * wid;
  var roofArea = footprintArea * multiplier;
  var squares = (roofArea / 100) * (1 + waste / 100);
  var squaresRounded = Math.ceil(squares);
  var cost = squaresRounded * costPerSquare;

  return 'Pitch multiplier: ' + round(multiplier, 3) +
    ' | Roof area: ' + round(roofArea, 2) + ' sq ft' +
    ' | Squares (with waste): ' + round(squares, 2) +
    ' | Squares to order: ' + squaresRounded +
    ' | Estimated cost: ' + money(cost);
};
