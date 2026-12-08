window.calcWallpaper = function () {
  var wallHeight = num('wallHeight');
  var wallLength = num('wallLength');
  var rollWidth = num('rollWidth');
  var rollLength = num('rollLength');
  var repeatEl = document.getElementById('repeat');
  var repeat = repeatEl && repeatEl.value !== '' ? parseFloat(repeatEl.value) : 0;
  var wasteEl = document.getElementById('waste');
  var waste = wasteEl && wasteEl.value !== '' ? parseFloat(wasteEl.value) : 10;

  if (wallHeight <= 0) throw new Error('Wall height must be greater than 0');
  if (wallLength <= 0) throw new Error('Total wall length must be greater than 0');
  if (rollWidth <= 0) throw new Error('Roll width must be greater than 0');
  if (rollLength <= 0) throw new Error('Roll length must be greater than 0');
  if (isNaN(repeat) || repeat < 0) throw new Error('Pattern repeat cannot be negative');
  if (isNaN(waste) || waste < 0) throw new Error('Waste percentage cannot be negative');

  var dropLength = wallHeight + repeat / 12;
  var stripsPerRoll = Math.floor(rollLength / dropLength);
  if (stripsPerRoll < 1) throw new Error('Roll is too short for one strip at this wall height and repeat');
  var usablePerRoll = stripsPerRoll * rollWidth * wallHeight;
  var wallArea = wallLength * wallHeight;
  var rolls = Math.ceil((wallArea / usablePerRoll) * (1 + waste / 100));

  return 'Effective drop length: ' + round(dropLength, 2) + ' ft | Strips per roll: ' + stripsPerRoll +
    ' | Usable area per roll: ' + round(usablePerRoll, 2) + ' sq ft | Wall area: ' + round(wallArea, 2) +
    ' sq ft | Rolls needed: ' + rolls;
};
