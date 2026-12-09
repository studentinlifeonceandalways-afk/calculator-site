/* Travel Budget Calculator — CalcHub */
function tbOptional(id) {
  var el = document.getElementById(id);
  if (!el) return 0;
  var v = parseFloat(el.value);
  return isNaN(v) ? 0 : v;
}

window.calcTravelBudget = function () {
  var days = num('tbDays');
  var travelers = num('tbTravelers');
  var lodging = num('tbLodging');
  var food = num('tbFood');
  var activities = num('tbActivities');

  if (days <= 0) throw new Error('Trip length must be greater than 0 days.');
  if (travelers <= 0) throw new Error('Number of travelers must be greater than 0.');
  if (lodging < 0 || food < 0 || activities < 0) {
    throw new Error('Daily costs cannot be negative.');
  }

  var flights = tbOptional('tbFlights');
  var visas = tbOptional('tbVisas');
  var insurance = tbOptional('tbInsurance');
  var other = tbOptional('tbOther');

  if (flights < 0 || visas < 0 || insurance < 0 || other < 0) {
    throw new Error('One-time costs cannot be negative.');
  }

  var perPersonPerDay = lodging + food + activities;
  var dailyTotal = days * travelers * perPersonPerDay;
  var oneTime = flights + visas + insurance + other;
  var total = dailyTotal + oneTime;

  var perPerson = total / travelers;
  var perDay = total / days;

  return 'Daily costs: ' + money(dailyTotal) +
    ' | One-time costs: ' + money(oneTime) +
    ' | Total trip budget: ' + money(total) +
    ' | Per person: ' + money(perPerson) +
    ' | Per day: ' + money(perDay);
};
