window.calcSalaryToHourly = function () {
  var salary = num('salary');
  var hours = num('hours');
  var weeks = num('weeks');

  if (salary <= 0) throw new Error('Salary must be greater than 0');
  if (hours <= 0) throw new Error('Hours per week must be greater than 0');
  if (weeks <= 0) throw new Error('Weeks per year must be greater than 0');

  var totalHours = hours * weeks;
  var hourly = salary / totalHours;
  var monthly = salary / 12;
  var weekly = salary / weeks;

  return 'Hourly: ' + money(hourly) +
         ' | Monthly: ' + money(monthly) +
         ' | Weekly: ' + money(weekly);
};
