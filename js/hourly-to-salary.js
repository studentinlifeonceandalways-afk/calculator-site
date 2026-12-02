window.calcHourlyToSalary = function () {
  var hourly = num('hourly');
  var hours = num('hours');
  var weeks = num('weeks');

  if (hourly <= 0) throw new Error('Hourly rate must be greater than 0');
  if (hours <= 0) throw new Error('Hours per week must be greater than 0');
  if (weeks <= 0) throw new Error('Weeks per year must be greater than 0');

  var weekly = hourly * hours;
  var annual = weekly * weeks;
  var monthly = annual / 12;

  return 'Annual: ' + money(annual) +
         ' | Monthly: ' + money(monthly) +
         ' | Weekly: ' + money(weekly);
};
