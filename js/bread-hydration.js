window.calcBreadHydration = function () {
  var flour = num('flourWeight');
  if (flour <= 0) throw new Error('Flour weight must be greater than 0');

  var modeEl = document.getElementById('mode');
  var mode = modeEl ? modeEl.value : 'hydration-from-water';

  var starterWeight = 0;
  var starterHydration = 100;
  var swEl = document.getElementById('starterWeight');
  var shEl = document.getElementById('starterHydration');
  if (swEl && swEl.value !== '') {
    starterWeight = parseFloat(swEl.value);
    if (isNaN(starterWeight) || starterWeight < 0) {
      throw new Error('Starter weight must be 0 or greater');
    }
  }
  if (starterWeight > 0 && shEl && shEl.value !== '') {
    starterHydration = parseFloat(shEl.value);
    if (isNaN(starterHydration) || starterHydration < 0) {
      throw new Error('Starter hydration must be 0 or greater');
    }
  }

  var hasStarter = starterWeight > 0;
  var starterFlour = hasStarter ? starterWeight / (1 + starterHydration / 100) : 0;
  var starterWater = hasStarter ? starterWeight - starterFlour : 0;

  if (mode === 'hydration-from-water') {
    var water = num('waterWeight');
    if (water < 0) throw new Error('Water weight must be 0 or greater');
    var straightHyd = (water / flour) * 100;
    var msg = 'Hydration (straight): ' + round(straightHyd, 1) + '%';
    if (hasStarter) {
      var totalFlour = flour + starterFlour;
      var totalWater = water + starterWater;
      var effectiveHyd = (totalWater / totalFlour) * 100;
      msg += ' | With starter: ' + round(effectiveHyd, 1) + '%';
    }
    return msg;
  }

  if (mode === 'water-from-hydration') {
    var target = num('targetHydration');
    if (target < 0) throw new Error('Target hydration must be 0 or greater');
    var straightWater = (flour * target) / 100;
    var msg2 = 'Water needed (straight): ' + round(straightWater, 1) + ' g';
    if (hasStarter) {
      var totalFlour2 = flour + starterFlour;
      var neededTotalWater = (totalFlour2 * target) / 100;
      var addedWater = neededTotalWater - starterWater;
      if (addedWater < 0) addedWater = 0;
      msg2 += ' | Added water (incl. starter): ' + round(addedWater, 1) + ' g';
    }
    return msg2;
  }

  throw new Error('Invalid mode');
};
