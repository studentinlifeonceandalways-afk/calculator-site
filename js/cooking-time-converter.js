window.calcCookingTimeConverter = function () {
  var modeEl = document.getElementById('mode');
  var mode = modeEl ? modeEl.value : 'conventional-to-convection';

  var baseTime = num('baseTime');
  if (baseTime <= 0) throw new Error('Base cooking time must be greater than 0');

  if (mode === 'conventional-to-convection') {
    var reduction = num('reductionPercent');
    if (reduction < 0) throw new Error('Time reduction must be 0 or greater');
    if (reduction >= 100) throw new Error('Time reduction must be less than 100%');
    var convTime = baseTime * (1 - reduction / 100);
    return 'Convection time: ' + round(convTime, 1) + ' min' +
      ' (from ' + round(baseTime, 1) + ' min conventional, −' + round(reduction, 1) + '%)';
  }

  if (mode === 'convection-to-conventional') {
    var increase = num('increasePercent');
    if (increase < 0) throw new Error('Time increase must be 0 or greater');
    var stdTime = baseTime * (1 + increase / 100);
    return 'Conventional time: ' + round(stdTime, 1) + ' min' +
      ' (from ' + round(baseTime, 1) + ' min convection, +' + round(increase, 1) + '%)';
  }

  if (mode === 'scale-by-factor') {
    var factor = num('scaleFactor');
    if (factor <= 0) throw new Error('Scale factor must be greater than 0');
    var scaledTime = baseTime * factor;
    return 'Scaled time: ' + round(scaledTime, 1) + ' min' +
      ' (from ' + round(baseTime, 1) + ' min at ×' + round(factor, 2) + ')';
  }

  throw new Error('Invalid conversion mode');
};
