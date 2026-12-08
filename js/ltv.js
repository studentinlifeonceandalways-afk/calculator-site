window.calcLtv = function () {
  var aov = num('aov');
  var freq = num('frequency');
  var lifespan = num('lifespan');
  var margin = num('grossMargin');
  if (aov <= 0) throw new Error('Average order value must be greater than 0');
  if (freq <= 0) throw new Error('Purchase frequency must be greater than 0');
  if (lifespan <= 0) throw new Error('Customer lifespan must be greater than 0');
  if (margin < 0 || margin > 100) throw new Error('Gross margin must be between 0 and 100');
  var revenueLtv = aov * freq * lifespan;
  var netLtv = revenueLtv * (margin / 100);
  return 'Revenue LTV: ' + money(revenueLtv) + ' | Net LTV (at ' + round(margin, 1) + '% margin): ' + money(netLtv);
};
