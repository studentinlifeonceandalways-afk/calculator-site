/* Recipe Scaling Calculator — CalcHub */
window.calcRecipeScaling = function () {
  var original = num('originalServings');
  var desired = num('desiredServings');

  if (original <= 0) throw new Error('Original servings must be greater than 0.');
  if (desired <= 0) throw new Error('Desired servings must be greater than 0.');

  var box = document.getElementById('ingredients');
  var raw = box ? box.value : '';
  if (!raw || !raw.trim()) throw new Error('Enter at least one ingredient line.');

  var lines = raw.split(/\r?\n/);
  var factor = desired / original;
  var out = [];
  var count = 0;

  for (var i = 0; i < lines.length; i++) {
    var line = lines[i].trim();
    if (!line) continue;

    count++;
    if (count > 10) {
      throw new Error('Please enter no more than 10 ingredient lines.');
    }

    var tokens = line.split(/\s+/);
    if (tokens.length < 2) {
      throw new Error('Line "' + line + '" needs a quantity followed by a unit.');
    }

    var qty = parseFloat(tokens[0]);
    if (isNaN(qty)) {
      throw new Error('Line "' + line + '": quantity "' + tokens[0] + '" is not a number.');
    }

    var unit = tokens.slice(1).join(' ');
    var scaled = qty * factor;

    out.push(round(scaled, 2) + ' ' + unit);
  }

  if (out.length === 0) throw new Error('Enter at least one ingredient line.');

  return 'Scale factor: ' + round(factor, 4) + 'x | ' + out.join(' | ');
};
