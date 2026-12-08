window.calcDecking = function () {
  var deckLength = num('deckLength');
  var deckWidth = num('deckWidth');
  var boardWidth = num('boardWidth');
  var gapEl = document.getElementById('gap');
  var gap = gapEl && gapEl.value !== '' ? parseFloat(gapEl.value) : 0.125;
  var boardLength = num('boardLength');
  var wasteEl = document.getElementById('waste');
  var waste = wasteEl && wasteEl.value !== '' ? parseFloat(wasteEl.value) : 10;
  var costPerBoard = num('costPerBoard');

  if (deckLength <= 0 || deckWidth <= 0) throw new Error('Deck length and width must be greater than 0');
  if (boardWidth <= 0) throw new Error('Board width must be greater than 0');
  if (isNaN(gap) || gap < 0) throw new Error('Gap cannot be negative');
  if (boardLength <= 0) throw new Error('Board length must be greater than 0');
  if (isNaN(waste) || waste < 0) throw new Error('Waste percentage cannot be negative');
  if (costPerBoard < 0) throw new Error('Cost per board cannot be negative');

  var effectiveWidth = (boardWidth + gap) / 12;
  var rows = Math.ceil(deckWidth / effectiveWidth);
  var boardsPerRow = Math.ceil(deckLength / boardLength);
  var totalBoards = rows * boardsPerRow;
  var totalWithWaste = Math.ceil(totalBoards * (1 + waste / 100));
  var cost = totalWithWaste * costPerBoard;

  return 'Rows: ' + rows + ' | Boards per row: ' + boardsPerRow +
    ' | Total boards: ' + totalBoards + ' | With waste: ' + totalWithWaste +
    ' | Estimated cost: ' + money(cost);
};
