window.calcAirbnbIncome = function () {
  var rate = num('rate');
  var nightsAvail = num('nightsAvail');
  var occupancy = num('occupancy');
  var cleaning = num('cleaning');
  var avgStay = num('avgStay');
  var platformFee = num('platformFee');
  var monthlyCost = num('monthlyCost');

  if (rate < 0) throw new Error('Nightly rate cannot be negative');
  if (nightsAvail <= 0) throw new Error('Nights available must be greater than 0');
  if (nightsAvail > 365) throw new Error('Nights available cannot exceed 365');
  if (occupancy < 0 || occupancy > 100) throw new Error('Occupancy must be between 0 and 100');
  if (cleaning < 0) throw new Error('Cleaning fee cannot be negative');
  if (avgStay <= 0) throw new Error('Average nights per stay must be greater than 0');
  if (platformFee < 0 || platformFee > 100) throw new Error('Platform fee must be between 0 and 100');
  if (monthlyCost < 0) throw new Error('Monthly carrying costs cannot be negative');

  var occupiedNights = nightsAvail * occupancy / 100;
  var stays = occupiedNights / avgStay;
  var gross = (rate * occupiedNights) + (cleaning * stays);
  var netAnnual = gross * (1 - platformFee / 100) - (monthlyCost * 12);
  var netMonthly = netAnnual / 12;

  return 'Occupied nights: ' + round(occupiedNights, 1) +
    ' | Gross revenue: ' + money(gross) +
    ' | Net annual: ' + money(netAnnual) +
    ' | Net monthly: ' + money(netMonthly);
};
