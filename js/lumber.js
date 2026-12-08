window.calcLumber = function () {
  var thickness = num('thickness');
  var width = num('width');
  var length = num('length');
  var quantity = num('quantity');
  var costPerBF = num('costPerBF');

  if (thickness <= 0 || width <= 0) throw new Error('Nominal thickness and width must be greater than 0');
  if (length <= 0) throw new Error('Length must be greater than 0');
  if (quantity < 1) throw new Error('Quantity must be at least 1');
  if (costPerBF < 0) throw new Error('Cost per board foot cannot be negative');

  var bfPerPiece = (thickness * width * length) / 12;
  var totalBF = bfPerPiece * quantity;
  var cost = totalBF * costPerBF;

  return 'Board feet per piece: ' + round(bfPerPiece, 3) +
    ' | Total board feet: ' + round(totalBF, 2) +
    ' | Estimated cost: ' + money(cost);
};
