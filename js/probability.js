window.calcProbability = function () {
  var modeEl = document.getElementById('mode');
  var mode = modeEl ? modeEl.value : 'single';

  if (mode === 'single') {
    var fav = num('fav');
    var total = num('total');

    if (total <= 0) throw new Error('Total outcomes must be greater than 0');
    if (fav < 0) throw new Error('Favourable outcomes cannot be negative');
    if (fav > total) throw new Error('Favourable outcomes cannot exceed total outcomes');

    var p = fav / total;
    return 'Probability: ' + round(p, 6) +
      ' | As a percentage: ' + round(p * 100, 4) + '%' +
      ' | Odds in favour: ' + fav + ' : ' + (total - fav);
  }

  var paPct = num('probA');
  var pbPct = num('probB');

  if (paPct < 0 || paPct > 100) throw new Error('Probability of A must be between 0 and 100');
  if (pbPct < 0 || pbPct > 100) throw new Error('Probability of B must be between 0 and 100');

  var pa = paPct / 100;
  var pb = pbPct / 100;

  if (mode === 'both') {
    var both = pa * pb;
    return 'P(A and B) = ' + round(both, 6) +
      ' | As a percentage: ' + round(both * 100, 4) + '%';
  }

  if (mode === 'either') {
    var either = pa + pb - pa * pb;
    return 'P(A or B) = ' + round(either, 6) +
      ' | As a percentage: ' + round(either * 100, 4) + '%';
  }

  throw new Error('Unknown mode selected');
};
