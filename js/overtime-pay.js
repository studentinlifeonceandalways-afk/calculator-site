window.calcOvertimePay = function () {
  var rate = num('rate');
  var reg = num('regHours');
  var ot = num('otHours');
  var mult = num('multiplier');
  var weeks = num('weeks');

  if (rate <= 0) throw new Error('Hourly rate must be greater than 0');
  if (reg < 0) throw new Error('Regular hours cannot be negative');
  if (ot < 0) throw new Error('Overtime hours cannot be negative');
  if (mult < 1) throw new Error('Overtime multiplier must be at least 1');
  if (weeks <= 0) throw new Error('Weeks per year must be greater than 0');

  var regPay = rate * reg;
  var otPay = rate * mult * ot;
  var weekly = regPay + otPay;
  var premium = rate * (mult - 1) * ot;
  var annual = weekly * weeks;

  return 'Weekly gross: ' + money(weekly) +
         ' | Overtime premium: ' + money(premium) + '/week' +
         ' | Annual gross: ' + money(annual);
};
