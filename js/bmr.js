(function () {
  var tabs = document.querySelectorAll('.mode-tab');
  if (tabs.length === 0) return;
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var mode = this.dataset.tab;
      document.querySelectorAll('.mode-tab').forEach(function (t) {
        t.classList.toggle('active', t.dataset.tab === mode);
      });
      document.querySelectorAll('[data-mode]').forEach(function (el) {
        var modes = el.dataset.mode.split(/\s+/);
        el.style.display = (modes.indexOf('all') !== -1 || modes.indexOf(mode) !== -1) ? '' : 'none';
      });
    });
  });
  tabs[0].click();
})();

function getActiveMode() {
  var active = document.querySelector('.mode-tab.active');
  return active ? active.dataset.tab : 'mifflin';
}

function numOrZero(id) {
  var el = document.getElementById(id);
  if (!el) return 0;
  var val = (el.value || '').trim();
  if (val === '') return 0;
  var parsed = parseFloat(val);
  if (isNaN(parsed) || parsed < 0) return 0;
  return parsed;
}

window.calcBmr = function () {
  var mode = getActiveMode();
  var sexEl = document.getElementById('sex');
  var sex = sexEl ? sexEl.value : 'male';

  var weight = num('weight');
  if (weight <= 0) throw new Error('Weight must be greater than 0 kg');

  /* ---------- Katch-McArdle mode (weight + body fat only) ---------- */
  if (mode === 'katch') {
    var bodyFat = num('bodyFat');
    if (bodyFat <= 0 || bodyFat >= 100) {
      throw new Error('Body fat percentage must be between 0 and 100');
    }

    var lbm = weight * (1 - bodyFat / 100);
    var bmrK = 370 + 21.6 * lbm;

    return 'BMR (Katch-McArdle): ' + round(bmrK, 0) + ' kcal/day' +
      ' | Lean body mass: ' + round(lbm, 1) + ' kg' +
      ' | Body fat: ' + round(bodyFat, 1) + '%' +
      ' | Sedentary: ' + round(bmrK * 1.2, 0) + ' kcal/day' +
      ' | Lightly active: ' + round(bmrK * 1.375, 0) + ' kcal/day' +
      ' | Moderately active: ' + round(bmrK * 1.55, 0) + ' kcal/day';
  }

  /* ---------- Mifflin-St Jeor and Harris-Benedict need age + height ---------- */
  var age = num('age');
  var height = num('height');

  if (age <= 0 || age > 120) throw new Error('Age must be between 1 and 120 years');
  if (height <= 0) throw new Error('Height must be greater than 0 cm');

  var bmr;

  if (mode === 'harris') {
    if (sex === 'male') {
      bmr = 88.362 + 13.397 * weight + 4.799 * height - 5.677 * age;
    } else {
      bmr = 447.593 + 9.247 * weight + 3.098 * height - 4.330 * age;
    }
  } else {
    /* Mifflin-St Jeor (default / original logic) */
    var offset = (sex === 'male') ? 5 : -161;
    bmr = 10 * weight + 6.25 * height - 5 * age + offset;
  }

  return 'BMR: ' + round(bmr, 0) + ' kcal/day' +
    ' | Sedentary: ' + round(bmr * 1.2, 0) + ' kcal/day' +
    ' | Lightly active: ' + round(bmr * 1.375, 0) + ' kcal/day' +
    ' | Moderately active: ' + round(bmr * 1.55, 0) + ' kcal/day';
};