window.calcMacrosForRecipes = function () {
  var ingredientsText = document.getElementById('ingredients').value;
  if (!ingredientsText || !ingredientsText.trim()) {
    throw new Error('Enter at least one ingredient line');
  }
  var servings = num('servings');
  if (servings <= 0) throw new Error('Servings must be greater than 0');

  var lines = ingredientsText.split(/\r?\n/);
  var totalCal = 0, totalP = 0, totalC = 0, totalF = 0, valid = 0;

  for (var i = 0; i < lines.length; i++) {
    var line = lines[i].trim();
    if (!line) continue;

    var parts = line.split(',').map(function (s) { return s.trim(); });
    if (parts.length !== 5) {
      throw new Error('Line ' + (i + 1) + ': expected 5 values (qty, kcal, protein, carbs, fat), got ' + parts.length);
    }
    var qty = parseFloat(parts[0]);
    var cal100 = parseFloat(parts[1]);
    var p100 = parseFloat(parts[2]);
    var c100 = parseFloat(parts[3]);
    var f100 = parseFloat(parts[4]);

    if (isNaN(qty) || isNaN(cal100) || isNaN(p100) || isNaN(c100) || isNaN(f100)) {
      throw new Error('Line ' + (i + 1) + ': all five values must be numeric');
    }
    if (qty <= 0) throw new Error('Line ' + (i + 1) + ': quantity must be greater than 0');
    if (cal100 < 0 || p100 < 0 || c100 < 0 || f100 < 0) {
      throw new Error('Line ' + (i + 1) + ': per-100g values must be 0 or greater');
    }

    var factor = qty / 100;
    totalCal += cal100 * factor;
    totalP   += p100 * factor;
    totalC   += c100 * factor;
    totalF   += f100 * factor;
    valid++;
  }

  if (valid === 0) throw new Error('No valid ingredient lines found');
  if (valid > 15) throw new Error('Up to 15 ingredient lines supported — got ' + valid);

  var perCal = totalCal / servings;
  var perP = totalP / servings;
  var perC = totalC / servings;
  var perF = totalF / servings;

  return 'Total: ' + round(totalCal, 0) + ' kcal, ' + round(totalP, 1) + ' g protein, ' +
    round(totalC, 1) + ' g carbs, ' + round(totalF, 1) + ' g fat' +
    ' | Per serving (' + servings + '): ' + round(perCal, 0) + ' kcal, ' +
    round(perP, 1) + ' g protein, ' + round(perC, 1) + ' g carbs, ' + round(perF, 1) + ' g fat';
};
