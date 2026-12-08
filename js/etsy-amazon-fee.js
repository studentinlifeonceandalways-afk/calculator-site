window.calcEtsyAmazonFee = function () {
  var salePrice = num('salePrice');
  var listingFee = num('listingFee');
  var referralPct = num('referralFee');
  var processingPct = num('processingFee');
  if (salePrice <= 0) throw new Error('Sale price must be greater than 0');
  if (listingFee < 0) throw new Error('Listing fee cannot be negative');
  if (referralPct < 0 || referralPct > 100) throw new Error('Referral fee must be between 0 and 100');
  if (processingPct < 0 || processingPct > 100) throw new Error('Processing fee must be between 0 and 100');
  var referralAmt = salePrice * (referralPct / 100);
  var processingAmt = salePrice * (processingPct / 100);
  var totalFees = listingFee + referralAmt + processingAmt;
  var net = salePrice - totalFees;
  var marginPct = (net / salePrice) * 100;
  return 'Total fees: ' + money(totalFees) + ' | Net payout: ' + money(net) + ' | Net margin: ' + round(marginPct, 2) + '%';
};
