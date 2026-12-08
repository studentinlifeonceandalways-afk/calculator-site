window.calcSaasQuickRatio = function () {
  var newMrr = num('newMrr');
  var expansion = num('expansionMrr');
  var churned = num('churnedMrr');
  var contraction = num('contractionMrr');
  if (newMrr < 0 || expansion < 0 || churned < 0 || contraction < 0) throw new Error('MRR values cannot be negative');
  var denom = churned + contraction;
  if (denom <= 0) throw new Error('Churned + contraction MRR must be greater than 0');
  var ratio = (newMrr + expansion) / denom;
  return 'SaaS Quick Ratio: ' + round(ratio, 2);
};
