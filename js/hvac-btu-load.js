window.calcHvacBtuLoad = function () {
  var area = num('area');
  var ceiling = num('ceiling');
  var climate = num('climate');
  var insEl = document.getElementById('insulation');
  var insFactor = insEl && insEl.value !== '' ? parseFloat(insEl.value) : 1.0;
  var windows = num('windows');

  if (area <= 0) throw new Error('Conditioned area must be greater than 0');
  if (ceiling <= 0) throw new Error('Ceiling height must be greater than 0');
  if (climate <= 0) throw new Error('Climate factor must be greater than 0');
  if (isNaN(insFactor) || insFactor <= 0) throw new Error('Insulation quality is invalid');
  if (windows < 0) throw new Error('Window count cannot be negative');

  var baseBtu = area * climate;
  var ceilingFactor = ceiling / 8;
  var adjusted = baseBtu * ceilingFactor * insFactor + windows * 1000;
  var tons = adjusted / 12000;

  return 'Base BTU: ' + round(baseBtu, 0) +
    ' | Ceiling factor: ' + round(ceilingFactor, 2) +
    ' | Insulation factor: ' + round(insFactor, 2) +
    ' | Adjusted BTU: ' + round(adjusted, 0) +
    ' | Recommended tonnage: ' + round(tons, 2) + ' tons';
};
