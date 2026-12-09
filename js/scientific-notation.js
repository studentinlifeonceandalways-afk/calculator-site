window.calcScientificNotation = function () {
  var modeEl = document.getElementById('mode');
  var mode = modeEl ? modeEl.value : 'convert';

  function parseInput(id, label) {
    var el = document.getElementById(id);
    var raw = el ? String(el.value).trim() : '';
    if (raw === '') throw new Error(label + ' is required');
    var v = Number(raw);
    if (!isFinite(v) || isNaN(v)) {
      throw new Error(label + ' is not a valid number (try 0.00045 or 4.5e-4)');
    }
    return v;
  }

  function toSci(x) {
    if (x === 0) return '0';
    var exp = Math.floor(Math.log10(Math.abs(x)));
    var mant = x / Math.pow(10, exp);
    // normalise for floating-point edge cases
    if (Math.abs(mant) >= 10) { mant = mant / 10; exp += 1; }
    if (Math.abs(mant) < 1)   { mant = mant * 10; exp -= 1; }
    return round(mant, 6) + ' × 10^' + exp;
  }

  var a = parseInput('num1', 'First number');

  if (mode === 'convert') {
    if (a === 0) return 'Zero cannot be written in scientific notation (the coefficient must be between 1 and 10). Plain value: 0';
    return 'Scientific notation: ' + toSci(a) + ' | Decimal value: ' + a;
  }

  var b = parseInput('num2', 'Second number');

  if (mode === 'multiply') {
    var prod = a * b;
    if (!isFinite(prod)) throw new Error('Result overflows the floating-point range');
    return 'Product: ' + toSci(prod) + ' | Decimal value: ' + prod;
  }

  if (mode === 'divide') {
    if (b === 0) throw new Error('Cannot divide by zero');
    var quot = a / b;
    if (!isFinite(quot)) throw new Error('Result overflows the floating-point range');
    return 'Quotient: ' + toSci(quot) + ' | Decimal value: ' + quot;
  }

  throw new Error('Unknown operation selected');
};
