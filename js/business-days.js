window.calcBusinessDays = function () {
  var modeEl = document.getElementById('mode');
  var mode = modeEl ? modeEl.value : 'between';
  var holidaysEl = document.getElementById('holidays');
  var holidaysText = holidaysEl ? holidaysEl.value.trim() : '';
  var holidaySet = {};

  function pad2(n) { return n < 10 ? '0' + n : '' + n; }
  function dateKey(d) {
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }

  if (holidaysText) {
    var tokens = holidaysText.split(/[\s,]+/).filter(function (t) { return t.length > 0; });
    for (var i = 0; i < tokens.length; i++) {
      var t = tokens[i];
      if (!/^\d{4}-\d{2}-\d{2}$/.test(t)) {
        throw new Error('Holiday "' + t + '" must be in YYYY-MM-DD format');
      }
      var p = t.split('-');
      var y = parseInt(p[0], 10), m = parseInt(p[1], 10), d = parseInt(p[2], 10);
      var test = new Date(y, m - 1, d);
      if (test.getFullYear() !== y || test.getMonth() !== m - 1 || test.getDate() !== d) {
        throw new Error('Holiday "' + t + '" is not a valid date');
      }
      holidaySet[t] = true;
    }
  }

  function isBusinessDay(d) {
    var dow = d.getDay();
    if (dow === 0 || dow === 6) return false;
    if (holidaySet[dateKey(d)]) return false;
    return true;
  }

  function parseDateInput(el, name) {
    if (!el || !el.value) throw new Error(name + ' is required');
    var p = el.value.split('-');
    var y = parseInt(p[0], 10), m = parseInt(p[1], 10), d = parseInt(p[2], 10);
    var dt = new Date(y, m - 1, d);
    if (dt.getFullYear() !== y || dt.getMonth() !== m - 1 || dt.getDate() !== d) {
      throw new Error(name + ' is not a valid date');
    }
    return dt;
  }

  var count = 0;

  if (mode === 'from-today') {
    var target = parseDateInput(document.getElementById('target-date'), 'Target date');
    var now = new Date();
    var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    if (target.getTime() === today.getTime()) {
      return 'Business days: 0';
    }
    var cursor;
    if (target > today) {
      cursor = new Date(today.getTime());
      cursor.setDate(cursor.getDate() + 1);
      while (cursor <= target) {
        if (isBusinessDay(cursor)) count++;
        cursor.setDate(cursor.getDate() + 1);
      }
    } else {
      cursor = new Date(target.getTime());
      while (cursor < today) {
        if (isBusinessDay(cursor)) count++;
        cursor.setDate(cursor.getDate() + 1);
      }
    }
    return 'Business days from today: ' + count;
  }

  var start = parseDateInput(document.getElementById('start-date'), 'Start date');
  var end = parseDateInput(document.getElementById('end-date'), 'End date');
  if (end < start) {
    var tmp = start; start = end; end = tmp;
  }
  var c = new Date(start.getTime());
  while (c <= end) {
    if (isBusinessDay(c)) count++;
    c.setDate(c.getDate() + 1);
  }
  return 'Business days: ' + count;
};
