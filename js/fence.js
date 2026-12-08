window.calcFence = function () {
  var linearFeet = num('linearFeet');
  var postSpacing = num('postSpacing');
  var rails = num('rails');
  var picketWidth = num('picketWidth');
  var picketGapEl = document.getElementById('picketGap');
  var picketGap = picketGapEl && picketGapEl.value !== '' ? parseFloat(picketGapEl.value) : 0.25;
  var gates = num('gates');
  var costPerLF = num('costPerLF');

  if (linearFeet <= 0) throw new Error('Fence length must be greater than 0');
  if (postSpacing <= 0) throw new Error('Post spacing must be greater than 0');
  if (rails < 1) throw new Error('Rails per section must be at least 1');
  if (picketWidth <= 0) throw new Error('Picket width must be greater than 0');
  if (isNaN(picketGap) || picketGap < 0) throw new Error('Picket gap cannot be negative');
  if (gates < 0) throw new Error('Gate count cannot be negative');
  if (costPerLF < 0) throw new Error('Cost per linear foot cannot be negative');

  var sections = Math.ceil(linearFeet / postSpacing);
  var posts = sections + 1;
  var railLF = sections * postSpacing * rails;
  var picketsPerFt = 12 / (picketWidth + picketGap);
  var pickets = Math.ceil(linearFeet * picketsPerFt);
  var cost = linearFeet * costPerLF;

  return 'Posts: ' + posts + ' | Rail linear feet: ' + round(railLF, 1) +
    ' | Pickets: ' + pickets + ' | Gates: ' + gates +
    ' | Estimated cost: ' + money(cost);
};
