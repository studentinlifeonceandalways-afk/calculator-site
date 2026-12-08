window.calcPregnancyDueDate = function () {
  var methodEl = document.getElementById('method');
  var method = methodEl ? methodEl.value : 'lmp';

  var dateEl = document.getElementById('startDate');
  var raw = dateEl ? dateEl.value : '';

  if (!raw) throw new Error('Please enter a date');

  var start = new Date(raw + 'T00:00:00');
  if (isNaN(start.getTime())) throw new Error('Please enter a valid date');

  var today = new Date();
  today.setHours(0, 0, 0, 0);

  if (start.getTime() > today.getTime()) {
    throw new Error('The date cannot be in the future');
  }

  var days = (method === 'conception') ? 266 : 280;

  var due = new Date(start.getTime());
  due.setDate(due.getDate() + days);

  var lmp = start;
  if (method === 'conception') {
    lmp = new Date(start.getTime());
    lmp.setDate(lmp.getDate() - 14);
  }

  var conception = new Date(lmp.getTime());
  conception.setDate(conception.getDate() + 14);

  var elapsedDays = Math.floor((today.getTime() - lmp.getTime()) / 86400000);
  var gestWeeks = Math.floor(elapsedDays / 7);
  var gestDays = elapsedDays % 7;

  var trimester = 'first';
  if (gestWeeks >= 27) trimester = 'third';
  else if (gestWeeks >= 14) trimester = 'second';

  var fmt = function (d) {
    var months = ['January','February','March','April','May','June',
                  'July','August','September','October','November','December'];
    return months[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear();
  };

  var out = 'Estimated due date: ' + fmt(due);
  out += ' | Estimated conception: ' + fmt(conception);

  if (elapsedDays >= 0) {
    out += ' | Gestational age today: ' + gestWeeks + ' weeks ' + gestDays + ' days';
    if (gestWeeks < 42) {
      out += ' (' + trimester + ' trimester)';
    }
  }

  return out;
};
